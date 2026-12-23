import { useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import DoFirstCard from "./DoFirstCard";
import type { ModeKey, Task } from "../lib/mockData";

type Filter = "all" | "today" | "week" | "done";

interface Props {
  mode: ModeKey;
  tasks: Task[];
  setTasks: Dispatch<SetStateAction<Task[]>>;
  onToggleTask: (task: Task) => void;
}

const CHECK = (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3">
    <path d="M5 12l5 5 9-10" />
  </svg>
);

const FILTERS: [Filter, string][] = [
  ["all", "All"],
  ["today", "Today"],
  ["week", "This week"],
  ["done", "Done"],
];

export default function TodoHub({ mode, tasks, setTasks, onToggleTask }: Props) {
  const [filter, setFilter] = useState<Filter>("all");

  const toggle = (task: Task) => {
    setTasks((prev) => prev.map((item) => (item.id === task.id ? { ...item, done: !item.done } : item)));
    onToggleTask(task);
  };

  const matches = (t: Task, f: Filter) =>
    f === "all" || (f === "done" ? t.done : !t.done && t.bucket === f);

  const count = (f: Filter) => tasks.filter((t) => matches(t, f)).length;
  const visible = tasks.filter((t) => matches(t, filter));
  const openCount = tasks.filter((t) => !t.done).length;

  return (
    <section className="col" aria-label="To-do hub">
      <div className="col-head">
        <h2>To-Do Hub</h2>
        <span className="mono">Mode · {mode}</span>
      </div>
      <p className="hub-sub">{openCount} open tasks</p>

      <div className="status" role="tablist">
        {FILTERS.map(([key, label]) => (
          <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>
            {label}
            <em>{count(key)}</em>
          </button>
        ))}
      </div>

      {/* key resets the step checkboxes when the mode changes */}
      <DoFirstCard key={mode} mode={mode} />

      {visible.map((t) => (
        <div key={t.id} className={"task" + (t.done ? " done" : "")}>
          <button
            className={"chk" + (t.done ? " on" : "")}
            aria-label="Toggle done"
            onClick={() => toggle(t)}
          >
            {CHECK}
          </button>
          <div className="body">
            <div className="t-title">{t.title}</div>
            <div className="meta">
              <span className="mono">Owner · {t.owner}</span>
              <span className="mono">
                {t.done ? "Done" : "Due"} {t.due}
              </span>
              <span className="mono">{t.mins}</span>
            </div>
          </div>
          <div className="right">
            <span className={"tag" + (t.src ? " new" : t.priority === "P1" ? " p1" : "")}>
              {t.src ?? t.priority}
            </span>
          </div>
        </div>
      ))}
    </section>
  );
}
