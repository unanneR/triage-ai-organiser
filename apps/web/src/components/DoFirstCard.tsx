import { useState } from "react";
import { MODES } from "../lib/mockData";
import type { ModeKey } from "../lib/mockData";

const CHECK = (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3">
    <path d="M5 12l5 5 9-10" />
  </svg>
);

export default function DoFirstCard({ mode }: { mode: ModeKey }) {
  const m = MODES[mode];
  const [done, setDone] = useState<Set<number>>(new Set());

  const toggle = (i: number) =>
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i); else next.add(i);
      return next;
    });

  return (
    <article className="dofirst">
      <div className="top">
        <span className="ai-label" style={{ margin: 0 }}><i></i>AI · Do first</span>
        <span className="mono">{m.time}</span>
      </div>
      <h3>{m.title}</h3>
      <p className="why">{m.why}</p>
      <ul className="steps">
        {m.steps.map((s, i) => (
          <li key={i} className={done.has(i) ? "done" : ""}>
            <span className="n">0{i + 1}</span>
            <button
              className={"chk" + (done.has(i) ? " on" : "")}
              aria-label="Mark step done"
              onClick={() => toggle(i)}
            >
              {CHECK}
            </button>
            <span>{s}</span>
          </li>
        ))}
      </ul>
      <div className="foot">
        <button className="btn-ghost">Why this?</button>
        <button className="btn-ink">Start focus</button>
      </div>
    </article>
  );
}