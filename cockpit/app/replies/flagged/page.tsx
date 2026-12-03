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
const views = {
  recommended: "Recommended", dates: "Date checks", waiting: "All flagged", reviewed: "Reviewed", held: "Added for checking",
} as const;
const empty: Record<FlagView, string> = {
  recommended: "No recent recommendations awaiting review.", dates: "No recent flags need a date check.",
  waiting: "No flagged posts awaiting review.", reviewed: "No decisions yet.", held: "No added posts waiting for a check.",
};

function FlagCard({ post, review }: FlagCardData) {
  const link = facebookGroupId(post.source_url) ? post.source_url : null;
  const stamp = post.source_posted_at;
  const sourceDate = stamp && /^\d{4}-\d\d-\d\dT/.test(stamp) && Number.isFinite(Date.parse(stamp)) ? when(stamp) : stamp;
  return <article className="card share-card" id={post.id}>
    <h3>{post.source_name}</h3>
    <p className="meta">{post.published_at ? <>Posted {when(post.published_at)}</> :
      <>Flagged {when(post.flagged_at)}{sourceDate && <> · Facebook showed “{sourceDate}”</>}</>}
      {post.queue_state === "older" && <> · Outside the five-day window</>}
      {post.queue_state === "date_checks" && post.bot_recommendation !== "check_date" && <> · Original date needs checking</>}</p>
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
  const cursor = typeof params.before === "string" ? params.before : undefined;
  // Older bookmarks used a bare cursor for the complete pending list.
  const view: FlagView = params.view && Object.hasOwn(views, params.view) ? params.view as FlagView :
    !params.view && cursor ? "waiting" : "recommended";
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
      {view === "recommended" && <p className="meta">Suggested additions posted in the last five days, newest first.</p>}
      {view === "dates" && <p className="meta">Open the original to check when it was posted.</p>}
      {view === "waiting" && <p className="meta">Your decisions and notes help the scanner review similar posts.</p>}
      {!page ? <p className="error-text" role="alert">Couldn’t load flagged posts. <a href={flagPageHref(view, cursor)}>Try again</a></p> : <>
        {page.cards.map((card) => <FlagCard key={card.post.id} {...card} />)}
        {!page.cards.length && <p className="meta card">{empty[view]}</p>}
        <nav aria-label="Post list pages" className="reply-tools">
          {cursor && <a href={flagPageHref(view)}>Back to newest</a>}
          {page.next && <a href={flagPageHref(view, page.next)}>Older posts</a>}
        </nav>
      </>}
    </section>
  </Chrome>;
}
