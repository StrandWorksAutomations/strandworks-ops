// Kinetic Clinician Facebook reply review (/replies). The Mac's reply inbox
// (highest-paying/tools/facebook-review) pushes its queue to kc_fb_replies and
// applies the owner's actions from kc_fb_reply_actions every 15 minutes
// (dashboard_sync.py via page_api.py run). The cockpit never posts to Facebook: Page replies send
// from the Mac after approval; group replies are posted by hand.

export type KcJobDetail = { source_id: string; title: string; employer: string; location?: string; pay?: string;
  employment_type?: string; details?: { label: string; value: string }[]; source_url?: string; checked_at: string; snapshot_source?: "website" | "match" };
export type KcJobLink = { label: string; url: string; share_url?: string; original_url?: string; job?: KcJobDetail;
  job_state?: "current" | "closed" | "unavailable"; job_checked_at?: string; match_recorded_at?: string };
export type KcEvidence = { claim: string; source_url: string; checked_at: string; note: string };

export type KcReply = {
  id: string;
  revision: number;
  status: string;
  source_kind: "public_group" | "owned_page" | "owner_supplied";
  source_name: string;
  source_url: string;
  title: string;
  post_text: string;
  context: string;
  topic: string;
  draft: string;
  approved_draft: string | null;
  promotion: string;
  job_links: KcJobLink[];
  evidence: KcEvidence[];
  delivery_state: string | null;
  created_at: string | null;
  synced_at: string;
  kind: "reply" | "follow_up";
  snoozed_until: string | null;
  results: KcResults | null;
  summary: string;
};

type SourceTiming = {
  source_freshness?: "recent" | "stale" | "unknown";
  source_published_at?: string | null;
  source_expires_at?: string | null;
};
/** The source post/comment timing and the results of rechecking the Page's own reply. */
export type KcResults = SourceTiming & { checks: number; checked_at: string; found: boolean; gone: boolean; reactions: number; replies: number; page_access?: KcPageAccess; prepared_reply?: string | null; posted_at?: string | null; selected_by_owner?: boolean };

const GROUP_REPLY_WINDOW = 120 * 3600_000;
type ReplyTiming = Pick<KcReply, "source_kind" | "created_at"> & { results: SourceTiming | null };

function timestamp(value?: string | null): number {
  return value && /(?:Z|[+-]\d\d:\d\d)$/.test(value) ? Date.parse(value) : NaN;
}

/** A first observation proves that a target is old, but only Facebook can establish that it is recent. */
export function groupReplyAgeIssue(reply: ReplyTiming, now = Date.now()): string | null {
  if (reply.source_kind !== "public_group") return null;
  const result = reply.results;
  const firstSeen = timestamp(reply.created_at);
  const published = timestamp(result?.source_published_at);
  const expires = timestamp(result?.source_expires_at);
  if (result?.source_freshness === "stale" || firstSeen + GROUP_REPLY_WINDOW <= now || published + GROUP_REPLY_WINDOW <= now) {
    return "The Facebook post or comment is at least five days old.";
  }
  const validPublication = Number.isFinite(published) && published <= now;
  const validDeadline = expires > now && expires <= now + GROUP_REPLY_WINDOW;
  if (result?.source_freshness !== "unknown" && (!result?.source_expires_at || validDeadline)
    && (validPublication || (!result?.source_published_at && result?.source_freshness === "recent" && validDeadline))) return null;
  return "The scan cannot confirm that this Facebook post or comment is under five days old.";
}

/** Sort conservative relative dates by the earliest possible publication time. */
export function replySourceOrder(reply: ReplyTiming): number {
  if (reply.source_kind !== "public_group") return timestamp(reply.created_at) || 0;
  const published = timestamp(reply.results?.source_published_at);
  return Number.isFinite(published) ? published : (timestamp(reply.results?.source_expires_at) - GROUP_REPLY_WINDOW) || 0;
}

export const KINETIC_PAGE_ID = "61595378964295";
export type KcPageAccess = {
  status: "unknown" | "ready" | "pending" | "profile_only" | "unavailable";
  actor_id: string;
  checked_at: string | null;
  note: string;
  proof_url: string;
  composer_label?: string;
};
export const UNKNOWN_PAGE_ACCESS: KcPageAccess = { status: "unknown", actor_id: KINETIC_PAGE_ID, checked_at: null, note: "", proof_url: "" };

export type KcJoinLimit = { observed_at: string; source_group_id: string; source_url: string; expires_at: null };

export const PUBLIC_5K_TARGET_CAMPAIGN = "public_5k_2026_11_01";
export type KcGroupTarget = {
  label: string;
  source_date: string;
  source_row: number;
  priority: number;
  section: "EMS" | "Nursing";
  type: "jobs" | "community" | "study" | "humor";
  role: string;
  reported_members: string;
  reported_posts_per_day: string;
  count_source: string;
  earlier_scan: boolean;
  reported_visibility: "public";
  source_group_label?: string;
};

export type KcGroup = {
  id: string; name: string; meta: string; lane: string; status: "joined" | "to_join"; url: string;
  stats: { queued?: number; posted?: number; dismissed?: number; replies_back?: number; reactions?: number; quiet?: boolean; page_access?: KcPageAccess; group_aliases?: string[]; personal_member_observed?: string | null; page_member_observed?: string | null; last_join_limit?: KcJoinLimit | null; target_campaigns?: Record<string, KcGroupTarget>; promotion?: string; rule_note?: string; rules_checked_on?: string };
};

export type KcPagePost = { id: string; draft: string; links: KcJobLink[]; status: "draft" | "approved" | "posted" | "dismissed"; created_at: string };

export type KcReplyAction = { id: number; item_id: string; action: ReplyActionKind; created_at: string; applied_at: string | null; result: string | null; snooze_until?: string | null; draft?: string | null; base_revision?: number };
export type PendingReplyEdit = { action: "save" | "approve"; draft: string };

/** The queue is read newest-first. Reload the exact submitted wording while the worker catches up. */
export function pendingReplyEdit(actions: KcReplyAction[], reply: Pick<KcReply, "id" | "revision">): PendingReplyEdit | null {
  const a = actions.find(a => a.item_id === reply.id && !a.applied_at && a.base_revision === reply.revision && (a.action === "save" || a.action === "approve"));
  return a?.draft && (a.action === "save" || a.action === "approve") ? { action: a.action, draft: a.draft } : null;
}

export const REPLY_COLUMNS =
  "id,revision,status,source_kind,source_name,source_url,title,post_text,context,topic,draft,approved_draft,promotion,job_links,evidence,delivery_state,created_at,synced_at,kind,snoozed_until,results,summary";

export const REPLY_ACTIONS = ["save", "approve", "posted", "dismiss", "snooze"] as const;
export const DISMISS_REASONS = ["No real match", "Wrong facts", "Already answered", "Post was deleted", "Bad tone", "Not worth it"] as const;
export const SNOOZE_HOURS = [24, 72] as const;
/** The Kinetic Clinician Page, where the weekly post is pasted by hand. */
export const PAGE_URL = "https://www.facebook.com/61595378964295";
export type ReplyActionKind = (typeof REPLY_ACTIONS)[number];
export const DRAFT_MAX = 4000;
export class ReplyAccessError extends Error {}

export const STATUS_LABEL: Record<string, string> = {
  needs_review: "to review",
  needs_context: "check context",
  approved: "approved",
  posted: "posted",
  dismissed: "dismissed",
};

type Result<T> = { ok: true; value: T } | { ok: false; error: string };

export type ReplyActionInput = { id: string; action: ReplyActionKind; revision: number; draft?: string; reason?: string; snooze_until?: string };

export function validateReplyAction(raw: unknown, now = Date.now()): Result<ReplyActionInput> {
  const r = (raw ?? {}) as Record<string, unknown>;
  if (typeof r.id !== "string" || !/^[0-9a-f]{24}$/.test(r.id)) return { ok: false, error: "Unknown reply." };
  if (!REPLY_ACTIONS.includes(r.action as ReplyActionKind)) return { ok: false, error: "Unknown action." };
  if (!Number.isInteger(r.revision)) return { ok: false, error: "Missing revision; refresh the page." };
  const action = r.action as ReplyActionKind;
  const value = { id: r.id, action, revision: r.revision as number };
  if (action === "dismiss") {
    if (r.reason === undefined) return { ok: true, value };
    if (!DISMISS_REASONS.includes(r.reason as (typeof DISMISS_REASONS)[number])) return { ok: false, error: "Unknown reason." };
    return { ok: true, value: { ...value, reason: r.reason as string } };
  }
  if (action === "snooze") {
    if (!SNOOZE_HOURS.includes(r.hours as (typeof SNOOZE_HOURS)[number])) return { ok: false, error: "Unknown snooze length." };
    return { ok: true, value: { ...value, snooze_until: new Date(now + (r.hours as number) * 3600_000).toISOString() } };
  }
  if (action !== "save" && action !== "approve") return { ok: true, value };
  const draft = typeof r.draft === "string" ? r.draft.trim() : "";
  if (!draft) return { ok: false, error: "The reply is empty." };
  if (draft.length > DRAFT_MAX) return { ok: false, error: `The reply is too long (${DRAFT_MAX} characters).` };
  return { ok: true, value: { ...value, draft, ...(r.reason === "context_reviewed" ? { reason: "context_reviewed" } : {}) } };
}

/** Only https links are rendered; anything else in a synced row is dropped. */
export function safeLinks(links: unknown): KcJobLink[] {
  if (!Array.isArray(links)) return [];
  return links.filter((l): l is KcJobLink =>
    !!l && typeof l.label === "string" && typeof l.url === "string" && /^https:\/\/[^\s]+$/.test(l.url)).slice(0, 12);
}

/**
 * What the owner already decided for a reply whose action the Mac has not applied yet:
 * "closed" (dismissed or posted), "approved", or null. The page shows that decision at once
 * instead of waiting up to 15 minutes for the sync.
 */
export function pendingDecision(actions: Pick<KcReplyAction, "item_id" | "action" | "applied_at">[], id: string): "closed" | "approved" | "snoozed" | null {
  const open = actions.filter((a) => a.item_id === id && !a.applied_at).map((a) => a.action);
  if (open.includes("dismiss") || open.includes("posted")) return "closed";
  if (open.includes("snooze")) return "snoozed";
  return open.includes("approve") ? "approved" : null;
}

export function isManual(reply: Pick<KcReply, "source_kind">): boolean {
  return reply.source_kind !== "owned_page";
}

export function facebookGroupId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" || !["www.facebook.com", "facebook.com", "m.facebook.com"].includes(parsed.hostname)) return null;
    return parsed.pathname.match(/^\/groups\/([0-9A-Za-z._-]+)(?:\/|$)/)?.[1] ?? null;
  } catch { return null; }
}

/** Personal membership never proves that the Kinetic Clinician Page can comment. */
export function pageAccessReady(access: KcPageAccess | null | undefined, groupId?: string | null, aliases: string[] = []): boolean {
  return access?.status === "ready" && access.actor_id === KINETIC_PAGE_ID
    && !!access.checked_at && /(?:Z|[+-]\d{2}:\d{2})$/.test(access.checked_at) && Number.isFinite(Date.parse(access.checked_at))
    && Date.now() - Date.parse(access.checked_at) <= 7 * 86400_000 && Date.parse(access.checked_at) <= Date.now()
    && /^(Comment|Answer|Write a comment|Write an answer) as Kinetic Clinician$/i.test(access.composer_label ?? "")
    && !!facebookGroupId(access.proof_url) && (!groupId || [groupId, ...aliases].includes(facebookGroupId(access.proof_url)!));
}

/** Only aliases observed on Facebook and saved by the local checker are synced here. */
export function groupIds(group: Pick<KcGroup, "id" | "stats">): string[] {
  const aliases = Array.isArray(group.stats.group_aliases) ? group.stats.group_aliases : [];
  return [group.id, ...aliases.filter((id) => typeof id === "string" && /^[0-9A-Za-z._-]{1,80}$/.test(id))];
}

export function replyGroupIds(reply: Pick<KcReply, "source_url">, groups: KcGroup[]): string[] {
  const groupId = facebookGroupId(reply.source_url);
  const group = groups.find((g) => groupId && groupIds(g).includes(groupId));
  return group ? groupIds(group) : [];
}

/** Whether a group's own rules let a reply carry a link: green, red or yellow on the page. */
export type LinkPolicy = "allowed" | "prohibited" | "unknown";
export const LINK_POLICY_LABEL: Record<LinkPolicy, string> = { allowed: "Links allowed", prohibited: "No links", unknown: "Link rule unknown" };
export function linkPolicy(value: string | null | undefined): LinkPolicy {
  return value === "allowed" || value === "prohibited" ? value : "unknown";
}
export type ReplyLinkRule = { policy: LinkPolicy; note: string; checked: string };
/** The rule of the group this reply goes to. Kinetic Clinician's own Page always allows its links. */
export function replyLinkRule(reply: Pick<KcReply, "source_kind" | "source_url" | "promotion">, groups: KcGroup[]): ReplyLinkRule {
  if (!isManual(reply)) return { policy: "allowed", note: "Kinetic Clinician's own Page.", checked: "" };
  const groupId = facebookGroupId(reply.source_url);
  const group = groups.find((g) => groupId && groupIds(g).includes(groupId));
  if (!group) return { policy: linkPolicy(reply.promotion), note: "", checked: "" };
  return { policy: linkPolicy(group.stats.promotion), note: group.stats.rule_note ?? "", checked: group.stats.rules_checked_on ?? "" };
}
export function groupLinkCounts(groups: KcGroup[]): Record<LinkPolicy, number> {
  const counts: Record<LinkPolicy, number> = { allowed: 0, prohibited: 0, unknown: 0 };
  for (const group of groups) counts[linkPolicy(group.stats.promotion)] += 1;
  return counts;
}

export function replyPageAccess(reply: Pick<KcReply, "source_kind" | "source_url">, groups: KcGroup[]): KcPageAccess | null {
  if (!isManual(reply)) return null;
  const groupId = facebookGroupId(reply.source_url);
  return groups.find((g) => groupId && groupIds(g).includes(groupId))?.stats.page_access ?? UNKNOWN_PAGE_ACCESS;
}

export function pageAccessLabel(access: KcPageAccess | null | undefined): string {
  if (pageAccessReady(access)) return "Kinetic Clinician can comment";
  if (access?.status === "pending") return "Page approval pending";
  if (access?.status === "profile_only") return "Personal profile only";
  if (access?.status === "unavailable") return "Page access unavailable";
  return "Page access needs checking";
}

export function pageAccessHelp(access: KcPageAccess | null | undefined): string {
  if (pageAccessReady(access)) return "On Facebook, confirm the comment box says Kinetic Clinician before pasting.";
  if (access?.status === "pending") return "The group admin must approve Kinetic Clinician to join or participate before this reply can be used.";
  if (access?.status === "profile_only") return "This group does not currently allow Kinetic Clinician to participate. Your personal membership cannot give the Page access.";
  if (access?.status === "unavailable") return "Facebook is not currently allowing Kinetic Clinician to comment in this group. Recheck access before using this reply.";
  return "Open Facebook as Kinetic Clinician and check this group's membership and comment box. Joining as Jonathan does not join the Page.";
}

export const GROUP_FILTERS = [
  { id: "ready", label: "Can comment" },
  { id: "pending", label: "Pending" },
  { id: "unavailable", label: "Unavailable" },
  { id: "unknown", label: "Needs check" },
  { id: "all", label: "All" },
] as const;
export type GroupFilter = (typeof GROUP_FILTERS)[number]["id"];

export function groupAccessStatus(group: KcGroup): Exclude<GroupFilter, "all"> {
  if (pageAccessReady(group.stats.page_access, group.id, groupIds(group))) return "ready";
  const status = group.stats.page_access?.status;
  if (status === "pending") return "pending";
  return status === "unavailable" || status === "profile_only" ? "unavailable" : "unknown";
}

export function groupFilterCounts(groups: KcGroup[]): Record<GroupFilter, number> {
  const counts = { ready: 0, pending: 0, unavailable: 0, unknown: 0, all: groups.length };
  for (const group of groups) counts[groupAccessStatus(group)] += 1;
  return counts;
}

export type GroupScope = "public_targets" | "all";

/** Discovery metadata never grants Page access or replaces the canonical group ID. */
export function publicGroupTarget(group: KcGroup): KcGroupTarget | null {
  const target = group.stats.target_campaigns?.[PUBLIC_5K_TARGET_CAMPAIGN];
  if (!target || typeof target !== "object" || target.source_date !== "2026-11-01" || target.reported_visibility !== "public"
    || !Number.isInteger(target.source_row) || target.source_row < 1 || target.source_row > 100
    || !Number.isInteger(target.priority) || target.priority < 1 || target.priority > 100
    || !["EMS", "Nursing"].includes(target.section) || !["jobs", "community", "study", "humor"].includes(target.type)
    || typeof target.earlier_scan !== "boolean") return null;
  const textFields = [target.label, target.role, target.reported_members, target.reported_posts_per_day, target.count_source];
  if (textFields.some((text) => typeof text !== "string" || text.length > 200)) return null;
  if ([target.label, target.role, target.count_source].some((text) => !text.trim())) return null;
  const members = target.reported_members.match(/^(\d+(?:\.\d+)?)([KM]?)\*?$/i);
  const unit = members?.[2].toUpperCase();
  if (!members || Number(members[1]) * (unit === "M" ? 1_000_000 : unit === "K" ? 1000 : 1) < 5000) return null;
  if (target.source_group_label !== undefined && (typeof target.source_group_label !== "string" || target.source_group_label.length > 200)) return null;
  return target;
}

export function groupsInScope(groups: KcGroup[], scope: GroupScope): KcGroup[] {
  return scope === "public_targets" ? groups.filter((group) => publicGroupTarget(group)) : groups;
}

/** Partial syncs remain accessible, but only the complete 100-row cohort becomes the default. */
export function defaultGroupScope(groups: KcGroup[]): GroupScope {
  const targets = groupsInScope(groups, "public_targets");
  return targets.length === 100
    && new Set(targets.map((group) => group.id)).size === 100
    && new Set(targets.map((group) => publicGroupTarget(group)!.priority)).size === 100
    && new Set(targets.map((group) => publicGroupTarget(group)!.source_row)).size === 100
    ? "public_targets" : "all";
}

/** A recent observed join-limit event, not a claim that the limit is still active. */
export function latestJoinLimit(groups: KcGroup[], at = Date.now()): KcJoinLimit | null {
  const events = groups.flatMap((group) => {
    const event = group.stats.last_join_limit;
    if (!event || event.expires_at !== null || !/(?:Z|[+-]\d{2}:\d{2})$/.test(event.observed_at)) return [];
    const observed = Date.parse(event.observed_at);
    if (!Number.isFinite(observed) || observed > at || at - observed > 14 * 86400_000) return [];
    if (!groupIds(group).includes(event.source_group_id) || facebookGroupId(event.source_url) !== event.source_group_id) return [];
    return [event];
  });
  return events.sort((a, b) => Date.parse(b.observed_at) - Date.parse(a.observed_at))[0] ?? null;
}

/** Search the full saved inventory; filters never remove a group from that inventory. */
export function filterGroups(groups: KcGroup[], status: GroupFilter, query: string, order: "activity" | "target_priority" = "activity"): KcGroup[] {
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const rank = { ready: 0, pending: 1, unknown: 2, unavailable: 3 };
  return groups.filter((group) => {
    if (status !== "all" && groupAccessStatus(group) !== status) return false;
    const target = publicGroupTarget(group);
    const text = [group.name, group.meta, group.lane, ...groupIds(group), target?.source_group_label, target?.role, target?.type, target?.section].filter(Boolean).join(" ").toLocaleLowerCase();
    return words.every((word) => text.includes(word));
  }).sort((a, b) => (order === "target_priority" ? (publicGroupTarget(a)?.priority ?? Number.MAX_SAFE_INTEGER) - (publicGroupTarget(b)?.priority ?? Number.MAX_SAFE_INTEGER) : 0)
    || rank[groupAccessStatus(a)] - rank[groupAccessStatus(b)]
    || (b.stats.posted ?? 0) - (a.stats.posted ?? 0)
    || (b.stats.replies_back ?? 0) - (a.stats.replies_back ?? 0)
    || a.name.localeCompare(b.name));
}

/** Snoozed until a later time, by the synced row or an action the Mac has not applied yet. */
export function snoozedUntil(reply: Pick<KcReply, "id" | "snoozed_until">, actions: Pick<KcReplyAction, "item_id" | "action" | "applied_at" | "snooze_until">[], now = Date.now()): string | null {
  const queued = actions.find((a) => a.item_id === reply.id && !a.applied_at && a.action === "snooze")?.snooze_until;
  const until = queued ?? reply.snoozed_until;
  return until && Date.parse(until) > now ? until : null;
}

/** "3 replies · 2 reactions", or why there is nothing to show yet. */
export function resultLine(results: KcResults | null): string | null {
  if (!results || !results.checks) return null;
  if (results.gone) return "post removed";
  if (!results.found) return "your comment wasn't found";
  const part = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
  return `${part(results.replies, "reply", "replies")} · ${part(results.reactions, "reaction", "reactions")}`;
}

export const PAGE_POST_ACTIONS = ["save", "approve", "posted", "dismiss"] as const;
export type PagePostAction = (typeof PAGE_POST_ACTIONS)[number];

export function validatePagePostAction(raw: unknown): Result<{ id: string; action: PagePostAction; draft?: string }> {
  const r = (raw ?? {}) as Record<string, unknown>;
  if (typeof r.id !== "string" || !/^\d{4}-W\d{2}$/.test(r.id)) return { ok: false, error: "Unknown post." };
  if (!PAGE_POST_ACTIONS.includes(r.action as PagePostAction)) return { ok: false, error: "Unknown action." };
  const action = r.action as PagePostAction;
  if (action !== "save" && action !== "approve") return { ok: true, value: { id: r.id, action } };
  const draft = typeof r.draft === "string" ? r.draft.trim() : "";
  if (!draft) return { ok: false, error: "The post is empty." };
  if (draft.length > DRAFT_MAX) return { ok: false, error: `The post is too long (${DRAFT_MAX} characters).` };
  return { ok: true, value: { id: r.id, action, draft } };
}

export function validateGroupJoined(raw: unknown): Result<{ group_id: string }> {
  const r = (raw ?? {}) as Record<string, unknown>;
  return typeof r.group_id === "string" && /^[0-9A-Za-z._-]{1,80}$/.test(r.group_id)
    ? { ok: true, value: { group_id: r.group_id } } : { ok: false, error: "Unknown group." };
}
