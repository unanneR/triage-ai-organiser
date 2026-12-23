import { useState } from "react";
import { commitNote, extractNote } from "../lib/api";

interface Props { onClose: () => void; onCommitted: () => void; }

export default function CaptureDialog({ onClose, onCommitted }: Props) {
  const [rawText, setRawText] = useState("");
  const [extraction, setExtraction] = useState<unknown>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const stage = async () => {
    setBusy(true); setError("");
    try { setExtraction((await extractNote(rawText)).extraction); } catch (reason) { setError(reason instanceof Error ? reason.message : "Unable to stage note."); } finally { setBusy(false); }
  };
  const commit = async () => {
    setBusy(true); setError("");
    try { await commitNote(rawText, extraction); onCommitted(); onClose(); } catch (reason) { setError(reason instanceof Error ? reason.message : "Unable to save note."); } finally { setBusy(false); }
  };
  const items = extraction && typeof extraction === "object" && Array.isArray((extraction as { actionItems?: unknown[] }).actionItems) ? (extraction as { summary?: string; actionItems: Array<{ title?: string }> }) : null;

  return <div className="dialog-backdrop" role="presentation"><section className="capture-dialog" role="dialog" aria-modal="true" aria-labelledby="capture-title">
    <div className="dialog-head"><div><p className="eyebrow">Capture note</p><h2 id="capture-title">Turn messy text into tasks</h2></div><button aria-label="Close" onClick={onClose}>✕</button></div>
    {!items ? <><textarea aria-label="Note text" value={rawText} onChange={(event) => setRawText(event.target.value)} placeholder="Paste meeting notes, a transcript, or a brain dump…" autoFocus />
      <button className="btn-ink" disabled={!rawText.trim() || busy} onClick={stage}>{busy ? "Staging…" : "Extract action items"}</button></> : <><p className="summary">{items.summary}</p><div className="capture-items">{items.actionItems.length ? items.actionItems.map((item, index) => <div key={index}>{item.title}</div>) : <p>No action items found. You can return and add more detail.</p>}</div><div className="g-actions"><button className="btn-ghost" disabled={busy} onClick={() => setExtraction(null)}>Back</button><button className="btn-ink" disabled={busy} onClick={commit}>{busy ? "Saving…" : "Confirm and add tasks"}</button></div></>}
    {error && <p className="auth-error" role="alert">{error}</p>}
  </section></div>;
}
