import { useState } from "react";
import { GOALS } from "../lib/mockData";
import type { Goal, Horizon, Task } from "../lib/mockData";

interface Props {
  onAddTasks: (items: Task[]) => void;
}

export default function GoalsPanel({ onAddTasks }: Props) {
  const [goals, setGoals] = useState<Record<Horizon, Goal[]>>(GOALS);
  const [horizon, setHorizon] = useState<Horizon>("short");

  const update = (id: number, fn: (g: Goal) => Goal) =>
    setGoals((prev) => ({
      short: prev.short.map((g) => (g.id === id ? fn(g) : g)),
      year: prev.year.map((g) => (g.id === id ? fn(g) : g)),
    }));

  const confirm = (g: Goal) => {
    update(g.id, (x) => ({ ...x, state: "confirmed", editing: false }));
    onAddTasks(
      g.path.map(([title, due], i) => ({
        id: `${Date.now()}-${i}`,
        title,
        owner: "Me",
        due,
        mins: "30 min",
        priority: "P2",
        bucket: "week",
        done: false,
        src: "Goal",
      }))
    );
  };

  const editStep = (g: Goal, i: number, value: string) =>
    update(g.id, (x) => ({
      ...x,
      path: x.path.map((p, idx) => (idx === i ? [value, p[1]] : p)),
    }));

  const list = goals[horizon];

  return (
    <div>
      <div className="g-top">
        <div className="seg" role="group" aria-label="Horizon">
          <button aria-pressed={horizon === "short"} onClick={() => setHorizon("short")}>Short-Term</button>
          <button aria-pressed={horizon === "year"} onClick={() => setHorizon("year")}>Yearly</button>
        </div>
        <p>{list.length} goals</p>
      </div>

      <div className="ai-hint">
        <span className="ai-label" style={{ margin: 0 }}><i></i>AI-suggested paths</span>
        <span className="mono">Added to To-Do only on confirm</span>
      </div>

      {list.map((g) => (
        <div className={`goal ${g.state}`} key={g.id}>
          <div className="gh">
            <h4>{g.title}</h4>
            {g.state === "confirmed" ? (
              <span className="stage ok">Confirmed</span>
            ) : g.state === "rejected" ? (
              <span className="stage">Rejected</span>
            ) : (
              <span className="stage sug">AI suggested</span>
            )}
          </div>
          <div className="sub mono" style={{ textTransform: "none", letterSpacing: ".02em" }}>{g.sub}</div>

          <ul className="path">
            {g.path.map(([title, due], i) => (
              <li key={i}>
                {g.editing ? (
                  <input
                    value={title}
                    onChange={(e) => editStep(g, i, e.target.value)}
                    style={{ flex: 1, border: "1px solid var(--slate)", borderRadius: 4, padding: "2px 6px", fontSize: 13 }}
                  />
                ) : (
                  <span>{title}</span>
                )}
                <span className="mono">{due}</span>
              </li>
            ))}
          </ul>

          {g.state === "suggested" && (
            <div className="g-actions">
              <button className="btn-ink sm" onClick={() => confirm(g)}>Confirm Path</button>
              <button className="btn-ghost sm" onClick={() => update(g.id, (x) => ({ ...x, editing: !x.editing }))}>
                {g.editing ? "Save" : "Edit"}
              </button>
              <button className="btn-ghost sm" onClick={() => update(g.id, (x) => ({ ...x, state: "rejected", editing: false }))}>
                Reject
              </button>
            </div>
          )}
          {g.state === "confirmed" && (
            <div className="g-actions">
              <span className="note">{g.path.length} milestones in To-Do Hub</span>
            </div>
          )}
          {g.state === "rejected" && (
            <div className="g-actions">
              <button className="btn-ghost sm" onClick={() => update(g.id, (x) => ({ ...x, state: "suggested" }))}>
                Undo
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
