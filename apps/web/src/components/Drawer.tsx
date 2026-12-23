import GoalsPanel from "./GoalsPanel";
import JobsPanel from "./JobsPanel";
import type { Task } from "../lib/mockData";

export type DrawerTab = "goals" | "jobs" | null;

interface Props {
  tab: DrawerTab;
  onTabChange: (t: DrawerTab) => void;
  onAddTasks: (items: Task[]) => void;
}

export default function Drawer({ tab, onTabChange, onAddTasks }: Props) {
  const active = tab ?? "goals";
  return (
    <aside className={"drawer" + (tab ? " open" : "")} aria-label="Goals and jobs">
      <div className="dr-head">
        <div className="dr-tabs">
          <button aria-pressed={active === "goals"} onClick={() => onTabChange("goals")}>
            Goals &amp; Paths
          </button>
          <button aria-pressed={active === "jobs"} onClick={() => onTabChange("jobs")}>
            Jobs Collector
          </button>
        </div>
        <button className="dr-close" aria-label="Close drawer" onClick={() => onTabChange(null)}>✕</button>
      </div>
      <div className="dr-body">
        {/* both stay mounted so their state survives switching tabs */}
        <div className={"panel" + (active === "goals" ? "" : " hidden")}>
          <GoalsPanel onAddTasks={onAddTasks} />
        </div>
        <div className={"panel" + (active === "jobs" ? "" : " hidden")}>
          <JobsPanel onAddTasks={onAddTasks} />
        </div>
      </div>
    </aside>
  );
}