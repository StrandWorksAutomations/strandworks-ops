import "server-only";
import { cookies } from "next/headers";
import { cookieNames, hasOwnerSession } from "./session";
import { flagCursor, type FlaggedPost, type FlagReview, type FlagView, type FlagPage, type FlagCardData } from "./kc-flag-review";
import { sbSelect } from "./supabase-rest";

const POST_COLUMNS = "id,source_url,source_name,post_text,intent,bot_reason,bot_recommendation,source_posted_at,flagged_at";
const REVIEW_COLUMNS = "decision,notes,decided_at,applied_at,result";
const PAGE_SIZE = 20;

export async function signedInForFlagReview(): Promise<boolean> {
  const jar = await cookies();
  return !jar.has(cookieNames.locked) && hasOwnerSession(jar.get(cookieNames.session)?.value);
}

export async function loadFlagPage(view: FlagView, before?: string): Promise<FlagPage> {
  const pending = view !== "reviewed" && view !== "held";
  const time = view === "recommended" ? "published_at" : pending ? "flagged_at" : "decided_at";
  const key = pending ? "id" : "flag_id";
  const q = new URLSearchParams({ order: `${time}.desc,${key}.desc`, limit: String(PAGE_SIZE + 1) });
  const cursor = flagCursor(before);
  const conditions: string[] = [];
  if (cursor) conditions.push(`or(${time}.lt.${cursor.time},and(${time}.eq.${cursor.time},${key}.lt.${cursor.id}))`);
  if (view === "held") {
    q.set("decision", "eq.add");
    conditions.push("or(applied_at.is.null,result.ilike.Held*,result.ilike.*needs context*)");
  }
  if (conditions.length) q.set("and", `(${conditions.join(",")})`);
  let cards: FlagCardData[];
  if (pending) {
    q.set("select", POST_COLUMNS + ",published_at,queue_state");
    if (view === "recommended") q.set("queue_state", "eq.recommended");
    if (view === "dates") q.set("queue_state", "eq.date_checks");
    cards = (await sbSelect<FlaggedPost>("kc_fb_flag_review_inbox", q.toString())).map((post) => ({ post, review: null }));
  } else {
    q.set("select", REVIEW_COLUMNS + `,post:kc_fb_flagged_posts!inner(${POST_COLUMNS})`);
    cards = (await sbSelect<FlagReview & { post: FlaggedPost }>("kc_fb_flag_reviews", q.toString()))
      .map(({ post, ...review }) => ({ post, review }));
  }
  const page = cards.slice(0, PAGE_SIZE);
  const last = page[page.length - 1];
  if (cards.length <= PAGE_SIZE) return { cards: page, next: null };
  const timestamp = view === "recommended" ? last.post.published_at : last.review?.decided_at ?? last.post.flagged_at;
  return { cards: page, next: `${timestamp}~${last.post.id}` };
}

export async function loadAddedForChecking(): Promise<FlagPage | null> {
  try {
    return await signedInForFlagReview() ? await loadFlagPage("held") : { cards: [], next: null };
  } catch {
    return null;
  }
}
