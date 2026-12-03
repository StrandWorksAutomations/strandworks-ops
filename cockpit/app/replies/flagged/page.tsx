import { redirect } from "next/navigation";
import { Chrome } from "../../components/Chrome";
import { facebookGroupId } from "@/lib/kc-replies";
import { flagPageHref, decisionLabel, reviewStatus, type FlagCardData, type FlagPage, type FlagView } from "@/lib/kc-flag-review";
import { loadFlagPage, signedInForFlagReview } from "@/lib/kc-flag-review-data";
import { OWNER_TIME_ZONE } from "@/lib/owner-loop";
import { FlagDecisionForm } from "./FlagDecisionForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Flagged posts — Kinetic Clinician" };
const when = (stamp: string) => new Date(stamp).toLocaleString("en-US", {
  month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: OWNER_TIME_ZONE, timeZoneName: "short",
});
const views = { waiting: "Awaiting review", reviewed: "Reviewed", held: "Added for checking" } as const;

function FlagCard({ post, review }: FlagCardData) {
  const link = facebookGroupId(post.source_url) ? post.source_url : null;
  const stamp = post.source_posted_at;
  const sourceDate = stamp && /^\d{4}-\d\d-\d\dT/.test(stamp) && Number.isFinite(Date.parse(stamp)) ? when(stamp) : stamp;
  return <article className="card share-card" id={post.id}>
    <h3>{post.source_name}</h3>
    <p className="meta">Flagged {when(post.flagged_at)}{sourceDate && <> · Facebook showed “{sourceDate}”</>}</p>
    <blockquote className="reply-post">{post.post_text}</blockquote>
    {link && <a href={link} target="_blank" rel="noopener noreferrer">Open original post on Facebook ↗</a>}
    <p><strong>{{ add: "Bot suggests adding", skip: "Bot suggests skipping", check_date: "Date needs checking" }[post.bot_recommendation]}</strong><br />{post.bot_reason}</p>
    {review ? <div>
      <p><strong>{decisionLabel(review.decision)}</strong> · <span className="meta">{when(review.decided_at)}</span></p>
      {review.notes && <p className="reply-thread"><strong>Your notes</strong><br />{review.notes}</p>}
      <p className="meta">{reviewStatus(review)} {review.applied_at && review.decision === "add" && /^(Added to Replies|Already in Replies)/i.test(review.result ?? "") &&
        <a href={`/replies#${post.id}`}>Open Replies</a>}</p>
    </div> : <FlagDecisionForm id={post.id} />}
  </article>;
}

export default async function FlaggedPostsPage({ searchParams }: { searchParams: Promise<{ view?: string; before?: string }> }) {
  if (!await signedInForFlagReview()) redirect("/login");
  const params = await searchParams;
  const view: FlagView = params.view === "reviewed" || params.view === "held" ? params.view : "waiting";
  const cursor = typeof params.before === "string" ? params.before : undefined;
  let page: FlagPage | null = null;
  try {
    page = await loadFlagPage(view, cursor);
  } catch { /* Show the retry link when a scan mirror cannot be read. */ }
  return <Chrome title="Flagged posts" sub="Kinetic Clinician Facebook replies" active="/replies">
    <section className="section">
      <nav className="reply-tools" aria-label="Flagged posts">
        {(Object.keys(views) as FlagView[]).map((key) => <a key={key} aria-current={key === view ? "page" : undefined} href={flagPageHref(key)}>{views[key]}</a>)}
      </nav>
      <div className="section-head"><h2>{views[view]}</h2></div>
      {view === "waiting" && <p>Choose which posts belong in Replies. The scanner uses your decisions and notes when it reviews similar posts.</p>}
      {!page ? <p className="error-text" role="alert">Couldn’t load flagged posts. <a href={flagPageHref(view, cursor)}>Try again</a></p> : <>
        {page.cards.map((card) => <FlagCard key={card.post.id} {...card} />)}
        {!page.cards.length && <p className="meta card">{view === "waiting" ? "No flagged posts awaiting review." : view === "held" ? "No added posts waiting for a check." : "No decisions yet."}</p>}
        <nav aria-label="Post list pages" className="reply-tools">
          {cursor && <a href={flagPageHref(view)}>Back to newest</a>}
          {page.next && <a href={flagPageHref(view, page.next)}>Older posts</a>}
        </nav>
      </>}
    </section>
  </Chrome>;
}
