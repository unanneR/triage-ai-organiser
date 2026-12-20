import DoFirstCard from "./DoFirstCard";
import type { ModeKey } from "../lib/mockData";

export default function TodoHub({ mode }: { mode: ModeKey }) {
  return (
    <section className="col" aria-label="To-do hub">
      <div className="col-head">
        <h2>To-Do Hub</h2>
        <span className="mono">Mode · {mode}</span>
      </div>
      {/* key resets the step checkboxes when the mode changes */}
      <DoFirstCard key={mode} mode={mode} />
      <p className="hub-sub">Task list goes here next.</p>
    </section>
  );
}