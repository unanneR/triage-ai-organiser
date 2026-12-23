import ModeSwitcher from "./ModeSwitcher";
import type { ModeKey } from "../lib/mockData";
import type { DrawerTab } from "./Drawer";

interface Props {
  mode: ModeKey;
  onModeChange: (m: ModeKey) => void;
  drawerTab: DrawerTab;
  onDrawerChange: (t: DrawerTab) => void;
  userEmail: string;
  onSignOut: () => void;
  onCapture: () => void;
}

export default function TopBar({ mode, onModeChange, drawerTab, onDrawerChange, userEmail, onSignOut, onCapture }: Props) {
  const toggle = (t: "goals" | "jobs") => onDrawerChange(drawerTab === t ? null : t);

  return (
    <header className="topbar">
      <div className="brand">
        <div className="mark"><i></i></div>
        <div>
          <b>Triage - AI Organizer</b>
          <span className="mono">20 Dec · 6 open</span>
        </div>
      </div>

      <label className="search card">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" />
        </svg>
        <input placeholder="Search notes, tasks, people" aria-label="Search" />
        <kbd>⌘K</kbd>
      </label>

      <ModeSwitcher mode={mode} onChange={onModeChange} />

      <button className="nav-btn" aria-pressed={drawerTab === "goals"} onClick={() => toggle("goals")}>
        Goals
      </button>
      <button className="nav-btn" aria-pressed={drawerTab === "jobs"} onClick={() => toggle("jobs")}>
        Jobs
      </button>
      <button className="btn-ink capture" onClick={onCapture}>+ Capture</button>
      <button className="nav-btn account" title={userEmail} onClick={onSignOut}>Sign out</button>
    </header>
  );
}
