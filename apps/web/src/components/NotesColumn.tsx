import { useState } from "react";
import { ACTIONS, NOTE, QUEUE } from "../lib/mockData";
import type { ActionItem, Task } from "../lib/mockData";

interface Props {
  onAddTasks: (items: Task[]) => void;
}

export default function NotesColumn({ onAddTasks }: Props) {
  const [actions, setActions] = useState<ActionItem[]>(ACTIONS);
  const [committed, setCommitted] = useState(false);
  const approved = actions.filter((action) => action.choice === "approve");

  const setChoice = (id: number, choice: ActionItem["choice"]) =>
    setActions((previous) => previous.map((action) => (
      action.id === id ? { ...action, choice } : action
    )));

  const confirmApproved = () => {
    if (!approved.length || committed) return;
    onAddTasks(approved.map((action, index) => ({
      id: `${Date.now()}-${index}`,
      title: action.title,
      owner: action.owner,
      due: action.due,
      mins: "30 min",
      priority: "P2",
      bucket: "week",
      done: false,
      src: "Note",
    })));
    setCommitted(true);
  };

  return (
    <section className="col" aria-label="Notes and staging">
      <div className="col-head">
        <div className="folder-tab"><b>Notes &amp; Staging</b><span className="mono">3</span></div>
        <span className="mono">{committed ? "Committed" : "Staged"}</span>
      </div>

      <article className="folder note">
        <div className="note-meta"><span className="mono">{NOTE.date}</span><span className="mono">· {NOTE.length}</span></div>
        <h3>{NOTE.title}</h3>
        <div className="ai-label"><i></i>AI summary</div>
        <p className="summary">{NOTE.summary}</p>

        <div className="sec-title"><span>Extracted action items</span><span className="mono">{actions.length} found</span></div>
        {actions.map((action) => (
          <div className="action" key={action.id}>
            <p>{action.title}</p>
            <div className="row">
              <div className="meta"><span className="mono">Owner · {action.owner}</span><span className="mono">Due {action.due}</span></div>
              <div className="seg" role="group" aria-label={`Review ${action.title}`}>
                <button aria-pressed={action.choice === "approve"} onClick={() => setChoice(action.id, "approve")}>Approve</button>
                <button aria-pressed={action.choice === "edit"} onClick={() => setChoice(action.id, "edit")}>Edit</button>
              </div>
            </div>
          </div>
        ))}
        <div className="g-actions" style={{ marginTop: 16 }}>
          <button className="btn-ink sm" disabled={!approved.length || committed} onClick={confirmApproved}>
            {committed ? "Approved tasks added" : `Confirm ${approved.length} approved`}
          </button>
          {!committed && <span className="note">Review before tasks are added</span>}
        </div>
      </article>

      <div className="queue">
        {QUEUE.map((note) => (
          <div className="q" key={note.title}><div className="stack"></div><div><b>{note.title}</b><span className="mono">{note.meta}</span></div></div>
        ))}
      </div>
      <div className="archive"><span>Archive · 28 notes</span><button className="mono">View all →</button></div>
    </section>
  );
}
