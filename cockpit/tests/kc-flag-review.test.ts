import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NextRequest } from "next/server";
import { beforeEach, expect, it, vi } from "vitest";
import { POST } from "../app/api/replies/flagged/route";
import FlaggedPostsPage from "../app/replies/flagged/page";
import { loadFlagPage } from "../src/lib/kc-flag-review-data";
import { flagCursor, flagPageHref, type FlaggedPost } from "../src/lib/kc-flag-review";
import { sbSelect, sbRpc } from "../src/lib/supabase-rest";
import { cookieNames, createSessionToken } from "../src/lib/session";

vi.stubGlobal("React", React);
vi.mock("server-only", () => ({}));
const jar = vi.hoisted(() => ({ has: vi.fn(), get: vi.fn() }));
vi.mock("next/headers", () => ({ cookies: async () => jar }));
vi.mock("../src/lib/supabase-rest", () => ({ sbSelect: vi.fn(), sbRpc: vi.fn() }));
beforeEach(() => { vi.resetAllMocks(); });
const id = "abcdefabcdef123456789012";
const stamp = "2026-11-30T10:30:00.123456+00:00";
const post: FlaggedPost = { id, flagged_at: stamp, source_posted_at: "2 hours ago", bot_recommendation: "skip", intent: "contract",
  bot_reason: "The available contract starts on a different date.", source_name: "Group A", post_text: "Looking for a January start.",
  source_url: "https://www.facebook.com/groups/123/posts/456/" };
const review = { decision: "add", notes: "Check nearby towns too.", decided_at: stamp, applied_at: null, result: null };
const origin = "http://localhost:3111";
async function vote(data: unknown, signed = true, requestOrigin = origin) {
  const headers = new Headers({ origin: requestOrigin, "content-type": "application/json" });
  if (signed) headers.set("cookie", `${cookieNames.session}=${await createSessionToken()}`);
  return POST(new NextRequest(origin + "/api/replies/flagged", { method: "POST", headers, body: JSON.stringify(data) }));
}

it("records either selection and the exact notes under the authenticated owner's session", async () => {
  vi.mocked(sbRpc).mockResolvedValue(true);
  for (const decision of ["add", "skip"]) {
    const notes = "Look at date first.\nConsider the commute.";
    const res = await vote({ id, decision, notes });
    expect(res.status).toBe(200);
    expect(res.headers.get("Cache-Control")).toBe("no-store");
    expect(sbRpc).toHaveBeenLastCalledWith("kc_review_fb_flag", { p_flag_id: id, p_decision: decision, p_notes: notes });
  }
});

it("rejects unsigned, foreign-origin, overlong or malformed votes and reports conflicting decisions", async () => {
  const ok = { id, decision: "skip", notes: "" };
  expect((await vote(ok, false)).status).toBe(401);
  expect((await vote(ok, true, "https://elsewhere.example")).status).toBe(403);
  for (const data of [{ ...ok, decision: "approve" }, { ...ok, id: "x" }, { ...ok, notes: "x".repeat(4001) }, { ...ok, notes: "\u0000" }]) {
    expect((await vote(data)).status).toBe(400);
  }
  expect(sbRpc).not.toHaveBeenCalled();
  vi.mocked(sbRpc).mockResolvedValueOnce(false).mockRejectedValueOnce(new Error("private"));
  expect((await vote(ok)).status).toBe(409);
  const failed = await vote(ok);
  expect(failed.status).toBe(502);
  expect(await failed.text()).not.toContain("private");
});

it("pages all undecided flags using the full timestamp and ID after cards leave the queue", async () => {
  const batch = Array.from({ length: 21 }, (_, ix) => ({ ...post, id: (100 - ix).toString(16).padStart(24, "0") }));
  vi.mocked(sbSelect).mockResolvedValueOnce(batch).mockResolvedValueOnce([]);
  const first = await loadFlagPage("waiting");
  expect(first.cards).toHaveLength(20);
  const q = new URLSearchParams(vi.mocked(sbSelect).mock.calls[0][1]);
  expect(vi.mocked(sbSelect).mock.calls[0][0]).toBe("kc_fb_flag_review_inbox");
  expect(q.get("queue_state")).toBeNull();
  expect(q.get("order")).toBe("flagged_at.desc,id.desc");
  expect(flagCursor(first.next!)).toEqual({ time: stamp, id: batch[19].id });
  await loadFlagPage("waiting", first.next!);
  expect(new URLSearchParams(vi.mocked(sbSelect).mock.calls[1][1]).get("and")).toContain(`flagged_at.eq.${stamp},id.lt.${batch[19].id}`);
  expect(flagCursor(`${stamp})~${id}`)).toBeNull();
  expect(new URL(flagPageHref("reviewed", first.next), origin).searchParams.get("before")).toBe(first.next);
});

it("defaults to verified recommendations and pages by original publication time across the whole inbox", async () => {
  jar.get.mockReturnValue({ value: await createSessionToken() });
  const published = "2026-11-28T16:45:10.765432+00:00";
  const batch = Array.from({ length: 21 }, (_, ix) => ({ ...post, id: (100 - ix).toString(16).padStart(24, "0"),
    published_at: published, source_posted_at: published, bot_recommendation: "add", queue_state: "recommended" }));
  vi.mocked(sbSelect).mockResolvedValueOnce(batch).mockResolvedValueOnce([]);
  const html = renderToStaticMarkup(await FlaggedPostsPage({ searchParams: Promise.resolve({}) }));
  expect(html).toContain("<h2>Recommended</h2>");
  for (const label of ["Posted ", "All flagged", "Date checks", "Should add", "Should not add", "Notes for the bot"]) expect(html).toContain(label);
  const [table, query] = vi.mocked(sbSelect).mock.calls[0];
  expect(table).toBe("kc_fb_flag_review_inbox");
  const q = new URLSearchParams(query);
  expect(q.get("queue_state")).toBe("eq.recommended");
  expect(q.get("order")).toBe("published_at.desc,id.desc");
  expect(q.get("limit")).toBe("21");
  const cursor = published + "~" + batch[19].id;
  expect(html).toContain(new URLSearchParams({ before: cursor }).toString());
  await loadFlagPage("recommended", cursor);
  expect(new URLSearchParams(vi.mocked(sbSelect).mock.calls[1][1]).get("and")).toContain(`published_at.eq.${published},id.lt.${batch[19].id}`);
});

it("renders the source, bot reasoning, private notes and both decisions, then shows the worker outcome in history", async () => {
  jar.get.mockReturnValue({ value: await createSessionToken() });
  vi.mocked(sbSelect).mockResolvedValueOnce([post]).mockResolvedValueOnce([{ ...review, post }])
    .mockResolvedValueOnce([{ ...review, post, applied_at: stamp, result: "Held because the original post is stale." }]);
  const render = async (view: string) => renderToStaticMarkup(await FlaggedPostsPage({ searchParams: Promise.resolve({ view }) }));
  const open = await render("waiting");
  for (const copy of [post.post_text, post.bot_reason, "Bot suggests skipping", "Notes for the bot", "Should add", "Should not add", post.source_url]) expect(open).toContain(copy);
  const reviewed = await render("reviewed");
  expect(reviewed).toContain(review.notes);
  expect(reviewed).toContain("Waiting for the scanner");
  expect(reviewed).not.toContain("<textarea");
  expect(await render("held")).toContain("Held because the original post is stale.");
  const args = vi.mocked(sbSelect).mock.calls[2];
  expect(args[0]).toBe("kc_fb_flag_reviews");
  expect(new URLSearchParams(args[1]).get("decision")).toBe("eq.add");
});

it("labels a missing date separately from the bot's judgment about relevance", async () => {
  jar.get.mockReturnValue({ value: await createSessionToken() });
  vi.mocked(sbSelect).mockResolvedValueOnce([{ ...post, source_posted_at: null, bot_recommendation: "check_date" }]);
  const html = renderToStaticMarkup(await FlaggedPostsPage({ searchParams: Promise.resolve({ view: "dates" }) }));
  expect(new URLSearchParams(vi.mocked(sbSelect).mock.calls[0][1]).get("queue_state")).toBe("eq.date_checks");
  expect(html).toContain("Date needs checking");
  expect(html).not.toContain("Bot suggests skipping");
  expect(html).toContain("Should add");
});

it("opens old all-flagged pagination bookmarks and labels expired cards without hiding the feedback controls", async () => {
  jar.get.mockReturnValue({ value: await createSessionToken() });
  vi.mocked(sbSelect).mockResolvedValueOnce([{ ...post, queue_state: "older" }]);
  const html = renderToStaticMarkup(await FlaggedPostsPage({ searchParams: Promise.resolve({ before: stamp + "~" + id }) }));
  for (const label of ["<h2>All flagged", "Outside the five-day window", "Should add", "Should not add"]) expect(html).toContain(label);
  expect(new URLSearchParams(vi.mocked(sbSelect).mock.calls[0][1]).get("queue_state")).toBeNull();
});

it("keeps private cards out of unsigned page requests", async () => {
  await expect(FlaggedPostsPage({ searchParams: Promise.resolve({}) })).rejects.toThrow("NEXT_REDIRECT");
  expect(sbSelect).not.toHaveBeenCalled();
});
