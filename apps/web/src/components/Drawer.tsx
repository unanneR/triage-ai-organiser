export type DrawerTab = "goals" | "jobs" | null;

interface Props {
  tab: DrawerTab;
  onTabChange: (t: DrawerTab) => void;
}

export default function Drawer({ tab, onTabChange }: Props) {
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
        {active === "goals" ? <p>Goals panel goes here.</p> : <p>Jobs panel goes here.</p>}
      </div>
    </aside>
  );
}