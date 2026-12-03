export type FlagDecision = "add" | "skip";
export type FlagView = "recommended" | "dates" | "waiting" | "reviewed" | "held";
export const FLAG_NOTES_MAX = 4000;
export const FLAG_ID = /^[0-9a-f]{24}$/;

export type FlaggedPost = {
  id: string;
  source_url: string;
  source_name: string;
  post_text: string;
  intent: string;
  bot_reason: string;
  bot_recommendation: FlagDecision | "check_date";
  source_posted_at: string | null;
  flagged_at: string;
  published_at?: string | null;
  queue_state?: "recommended" | "date_checks" | "older" | "other";
};

export type FlagReview = {
  decision: FlagDecision;
  notes: string;
  decided_at: string;
  applied_at: string | null;
  result: string | null;
};

export type FlagCardData = { post: FlaggedPost; review: FlagReview | null };
export type FlagPage = { cards: FlagCardData[]; next: string | null };
export const decisionLabel = (decision: FlagDecision) => decision === "add" ? "Should add" : "Should not add";

/** The exact database timestamp (including microseconds) breaks ties with the post ID. */
export function flagCursor(value?: string): { time: string; id: string } | null {
  if (!value) return null;
  const [time, id, extra] = value.split("~");
  if (extra !== undefined || !FLAG_ID.test(id ?? "") ||
      !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,6})?(?:Z|[+-]\d{2}:\d{2})$/.test(time) ||
      !Number.isFinite(Date.parse(time))) return null;
  return { time, id };
}

export function flagPageHref(view: FlagView, cursor?: string | null): string {
  const q = new URLSearchParams();
  if (view !== "recommended" || cursor) q.set("view", view);
  if (cursor) q.set("before", cursor);
  return "/replies/flagged" + (q.size ? "?" + q : "");
}

export function reviewStatus(review: FlagReview): string {
  if (review.applied_at && review.result) return review.result;
  if (review.decision === "skip") return review.applied_at ? "Kept out of Replies." : "Saved. Waiting for the scanner to apply your feedback.";
  return review.applied_at ? "Reviewed by the scanner." : "Saved. Waiting for the scanner to check this post for Replies.";
}
