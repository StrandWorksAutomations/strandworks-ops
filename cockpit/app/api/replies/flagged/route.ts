import { NextRequest, NextResponse } from "next/server";
import { FLAG_ID, FLAG_NOTES_MAX } from "@/lib/kc-flag-review";
import { cookieNames, hasOwnerSession, matchesBrowserOrigin } from "@/lib/session";
import { sbRpc } from "@/lib/supabase-rest";

export const dynamic = "force-dynamic";
const json = (body: unknown, status: number) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: NextRequest) {
  if (req.cookies.has(cookieNames.locked) || !await hasOwnerSession(req.cookies.get(cookieNames.session)?.value)) return json({ error: "Sign in to review this post." }, 401);
  if (!matchesBrowserOrigin(req)) return json({ error: "Save your decision from the dashboard." }, 403);
  if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return json({ error: "Send the decision as JSON." }, 415);
  const data = await req.json().catch(() => null);
  if (typeof data?.id !== "string" || !FLAG_ID.test(data.id) || !["add", "skip"].includes(data.decision) ||
    typeof data.notes !== "string" || data.notes.length > FLAG_NOTES_MAX || data.notes.includes("\u0000")) {
    return json({ error: "Choose a decision. Notes can be up to 4,000 characters." }, 400);
  }
  try {
    const saved = await sbRpc<boolean>("kc_review_fb_flag", { p_flag_id: data.id, p_decision: data.decision, p_notes: data.notes });
    if (!saved) return json({ error: "This post changed or already has a decision. Open Reviewed to check it." }, 409);
    return json({ saved: true }, 200);
  } catch {
    return json({ error: "Couldn’t confirm the save. Your notes are still here. Try again." }, 502);
  }
}
