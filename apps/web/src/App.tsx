import { useState } from "react";
import TopBar from "./components/TopBar";
import NotesColumn from "./components/NotesColumn";
import TodoHub from "./components/TodoHub";
import DayPlan from "./components/DayPlan";
import Drawer from "./components/Drawer";
import type { DrawerTab } from "./components/Drawer";
import type { ModeKey } from "./lib/mockData";

export default function App() {
  const [mode, setMode] = useState<ModeKey>("priority");
  const [drawerTab, setDrawerTab] = useState<DrawerTab>(null);

  return (
    <div className="desk">
      <TopBar
        mode={mode}
        onModeChange={setMode}
        drawerTab={drawerTab}
        onDrawerChange={setDrawerTab}
      />
      <div className="main">
        <NotesColumn />
        <TodoHub mode={mode} />
        <DayPlan />
      </div>
      <Drawer tab={drawerTab} onTabChange={setDrawerTab} />
    </div>
  );
}