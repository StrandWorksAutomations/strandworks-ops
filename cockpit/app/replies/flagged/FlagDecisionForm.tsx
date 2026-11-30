"use client";

import { useState } from "react";
import { decisionLabel, FLAG_NOTES_MAX, flagPageHref, type FlagDecision } from "@/lib/kc-flag-review";

export function FlagDecisionForm({ id }: { id: string }) {
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState<FlagDecision | null>(null);
  const [error, setError] = useState("");
  const [conflict, setConflict] = useState(false);

  async function decide(decision: FlagDecision) {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/replies/flagged", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, decision, notes }) });
      const result = await response.json();
      if (response.ok && result.saved === true) {
        setSaved(decision);
      } else {
        setError(result.error || "Couldn’t confirm the save. Try again.");
        setConflict(response.status === 409);
      }
    } catch {
      setError("Couldn’t confirm the save. Your notes are still here. Try again.");
    } finally {
      setBusy(false);
    }
  }

  if (saved) return <div role="status">
    <p><strong>{decisionLabel(saved)}</strong> · Decision saved</p>
    {notes && <p className="reply-thread">{notes}</p>}
    <a href={flagPageHref("reviewed")}>View decision history</a>
  </div>;
  return <div>
    <label className="reply-label" htmlFor={`flag-note-${id}`}>Notes for the bot <span className="meta">(optional)</span></label>
    <textarea id={`flag-note-${id}`} className="answer-input reply-draft" rows={3} value={notes} maxLength={FLAG_NOTES_MAX}
      placeholder="What should it look for next time?" disabled={busy} onChange={(event) => setNotes(event.target.value)} />
    <div className="confirm-row">
      <button type="button" className="token-btn approve" disabled={busy || conflict} onClick={() => decide("add")}>Should add</button>
      <button type="button" className="token-btn" disabled={busy || conflict} onClick={() => decide("skip")}>Should not add</button>
    </div>
    {busy && <p className="meta" role="status">Saving decision…</p>}
    {error && <p className="error-text" role="alert">{error} {conflict && <a href={flagPageHref("reviewed")}>View reviewed posts</a>}</p>}
  </div>;
}
