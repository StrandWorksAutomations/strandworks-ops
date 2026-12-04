import { beforeEach, describe, expect, it, vi } from "vitest";

const rest = vi.hoisted(() => ({ sbSelect: vi.fn(), sbInsert: vi.fn(), sbUpdate: vi.fn(), supabaseConfigured: vi.fn(() => true) }));
vi.mock("server-only", () => ({}));
vi.mock("../src/lib/supabase-rest", () => rest);
import { countRepliesToReview, queueReplyAction } from "../src/lib/kc-replies-data";
import { KINETIC_PAGE_ID, pendingDecision, ReplyAccessError, validateReplyAction } from "../src/lib/kc-replies";

const id = "0123456789abcdef01234567";
const groupReply = { revision: 1, status: "needs_review", source_kind: "public_group", source_url: "https://www.facebook.com/groups/1/posts/2/", results: { source_published_at: new Date().toISOString() } };
const action = { id, action: "approve" as const, revision: 1, draft: "Useful answer." };
const access = { status: "ready", actor_id: KINETIC_PAGE_ID, checked_at: new Date().toISOString(), proof_url: groupReply.source_url, composer_label: "Comment as Kinetic Clinician", note: "" };

beforeEach(() => { vi.clearAllMocks(); rest.sbSelect.mockResolvedValue([]); });

describe("reply actions enforce Page access on the server", () => {
  it("persists a deleted-post dismissal and closes the card when the queue is read again", async () => {
    const request = { id, action: "dismiss", revision: 1, reason: "Post was deleted" };
    const parsed = validateReplyAction(request);
    if (!parsed.ok) throw new Error(parsed.error);
    await queueReplyAction(parsed.value);
    expect(rest.sbSelect).not.toHaveBeenCalled();
    const [table, row] = rest.sbInsert.mock.calls[0];
    expect(table).toBe("kc_fb_reply_actions");
    expect(row).toMatchObject({ item_id: id, action: "dismiss", base_revision: 1, reason: "Post was deleted" });
    expect(pendingDecision([{ ...row, applied_at: null }], id)).toBe("closed");
  });
  it.each(["approve", "posted"] as const)("blocks %s for personal-only or unchecked groups without queueing", async (kind) => {
    rest.sbSelect.mockResolvedValueOnce([groupReply]).mockResolvedValueOnce([{ id: "1", stats: {} }]);
    await expect(queueReplyAction({ ...action, action: kind })).rejects.toBeInstanceOf(ReplyAccessError);
    expect(rest.sbInsert).not.toHaveBeenCalled();
  });
  it("requires the checked Page composer in the same group", async () => {
    rest.sbSelect.mockResolvedValueOnce([groupReply]).mockResolvedValueOnce([{ id: "1", stats: { page_access: { ...access, proof_url: "https://www.facebook.com/groups/2/" } } }]);
    await expect(queueReplyAction(action)).rejects.toBeInstanceOf(ReplyAccessError);
    expect(rest.sbInsert).not.toHaveBeenCalled();
  });
  it("queues an approval only after current group access is read back", async () => {
    rest.sbSelect.mockResolvedValueOnce([groupReply]).mockResolvedValueOnce([{ id: "1", stats: { page_access: access } }]);
    await queueReplyAction(action);
    expect(rest.sbSelect).toHaveBeenCalledTimes(3);
    expect(rest.sbInsert).toHaveBeenCalledWith("kc_fb_reply_actions", expect.objectContaining({ item_id: id, action: "approve", draft: "Useful answer." }));
  });
  it("rejects expired approvals but records a previously posted reply", async () => {
    const expired = { ...groupReply, results: { source_published_at: "2020-01-01T00:00:00Z" } };
    rest.sbSelect.mockResolvedValueOnce([expired]);
    await expect(queueReplyAction(action)).rejects.toThrow("at least five days old");
    expect(rest.sbInsert).not.toHaveBeenCalled();
    rest.sbSelect.mockResolvedValueOnce([expired]).mockResolvedValueOnce([{ id: "1", stats: { page_access: access } }]);
    await queueReplyAction({ ...action, action: "posted" });
    expect(rest.sbInsert).toHaveBeenCalledWith("kc_fb_reply_actions", expect.objectContaining({ action: "posted" }));
  });
  it("requires explicit context review on a manually selected post before approving or copying", async () => {
    const selected = { ...groupReply, status: "needs_context", results: { ...groupReply.results, selected_by_owner: true } };
    vi.mocked(rest.sbSelect).mockResolvedValueOnce([selected]);
    await expect(queueReplyAction(action, true)).rejects.toThrow("Check the original post");
    const parsed = validateReplyAction({ ...action, reason: "context_reviewed" });
    if (!parsed.ok) throw new Error(parsed.error);
    rest.sbSelect.mockResolvedValueOnce([selected]).mockResolvedValueOnce([{ id: "1", stats: { page_access: access } }]).mockResolvedValueOnce([]);
    await queueReplyAction(parsed.value);
    expect(rest.sbInsert).toHaveBeenCalledWith("kc_fb_reply_actions", expect.objectContaining({ item_id: id, action: "approve", reason: "context_reviewed" }));
  });
  it("rechecks repeat copies without inserting a second approval and refuses changed revisions", async () => {
    rest.sbSelect.mockResolvedValueOnce([groupReply]).mockResolvedValueOnce([{ id: "1", stats: { page_access: access } }]);
    await queueReplyAction(action, true);
    rest.sbSelect.mockResolvedValueOnce([{ ...groupReply, revision: 2 }]);
    await expect(queueReplyAction(action, true)).rejects.toThrow("has changed");
    rest.sbSelect.mockResolvedValueOnce([groupReply]).mockResolvedValueOnce([{ id: "1", stats: { page_access: access } }]).mockResolvedValueOnce([{ id: 5 }]);
    await expect(queueReplyAction(action, true)).rejects.toThrow("left the review queue");
    expect(rest.sbInsert).not.toHaveBeenCalled();
  });
  it("excludes expired and unverified group items from the Today count", async () => {
    rest.sbSelect.mockResolvedValueOnce([
      { ...groupReply, id: "fresh" }, { ...groupReply, id: "unknown", results: null },
      { ...groupReply, id: "stale", created_at: "2020-01-01T00:00:00Z", results: null },
      { ...groupReply, id: "snoozed", snoozed_until: new Date(Date.now() + 3600_000).toISOString() },
      { ...groupReply, id: "dismissed" }, { id: "page", source_kind: "owned_page", created_at: "2020-01-01T00:00:00Z" },
    ]).mockResolvedValueOnce([{ item_id: "dismissed" }]);
    expect(await countRepliesToReview()).toBe(2);
  });
  it("accepts a numeric permalink only when it is a verified alias of the checked group", async () => {
    rest.sbSelect.mockResolvedValueOnce([{ ...groupReply, source_url: "https://www.facebook.com/groups/307401089297853/posts/123/" }])
      .mockResolvedValueOnce([{ id: "Complexmedicine", stats: { group_aliases: ["307401089297853"], page_access: { ...access, proof_url: "https://www.facebook.com/groups/Complexmedicine/" } } }]);
    await queueReplyAction(action);
    expect(rest.sbInsert).toHaveBeenCalledTimes(1);
  });
  it("does not infer an alias from an unrelated ready group", async () => {
    rest.sbSelect.mockResolvedValueOnce([{ ...groupReply, source_url: "https://www.facebook.com/groups/999/posts/123/" }])
      .mockResolvedValueOnce([{ id: "Complexmedicine", stats: { group_aliases: ["307401089297853"], page_access: { ...access, proof_url: "https://www.facebook.com/groups/Complexmedicine/" } } }]);
    await expect(queueReplyAction(action)).rejects.toBeInstanceOf(ReplyAccessError);
    expect(rest.sbInsert).not.toHaveBeenCalled();
  });
  it("preserves saves and dismissals while group access is blocked", async () => {
    await queueReplyAction({ ...action, action: "save" });
    await queueReplyAction({ ...action, action: "dismiss" });
    expect(rest.sbSelect).not.toHaveBeenCalled();
    expect(rest.sbInsert).toHaveBeenCalledTimes(2);
  });
  it("does not apply the group gate to owned Page comments", async () => {
    rest.sbSelect.mockResolvedValueOnce([{ ...groupReply, source_kind: "owned_page" }]);
    await queueReplyAction(action);
    expect(rest.sbSelect).toHaveBeenCalledTimes(1);
    expect(rest.sbInsert).toHaveBeenCalledTimes(1);
  });
  it("approves a linked Page reply using the group rule and verified composer", async () => {
    const draft = "See https://kineticclinician.com/jobs/.";
    await queueReplyAction({ ...action, action: "save", draft });
    for (const [policy, reason] of [["prohibited", "prohibits"], ["unknown", "unconfirmed"]]) {
      rest.sbSelect.mockResolvedValueOnce([groupReply]).mockResolvedValueOnce([{ id: "1", stats: { promotion: policy, page_access: access } }]);
      await expect(queueReplyAction({ ...action, draft })).rejects.toThrow(reason);
    }
    rest.sbSelect.mockResolvedValueOnce([groupReply]).mockResolvedValueOnce([{ id: "1", stats: { promotion: "allowed" } }]);
    await expect(queueReplyAction({ ...action, draft })).rejects.toThrow("access to comment");
    expect(rest.sbInsert).toHaveBeenCalledTimes(1);
    rest.sbSelect.mockResolvedValueOnce([groupReply]).mockResolvedValueOnce([{ id: "1", stats: { promotion: "allowed", page_access: access } }]);
    await queueReplyAction({ ...action, draft });
    expect(rest.sbInsert).toHaveBeenLastCalledWith("kc_fb_reply_actions", expect.objectContaining({ action: "approve", draft }));
    expect(rest.sbInsert).toHaveBeenCalledTimes(2);
  });
});
