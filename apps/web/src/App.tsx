import { useState } from "react";
import TopBar from "./components/TopBar";
import NotesColumn from "./components/NotesColumn";
import TodoHub from "./components/TodoHub";
import DayPlan from "./components/DayPlan";
import Drawer from "./components/Drawer";
import type { DrawerTab } from "./components/Drawer";
import { TASKS } from "./lib/mockData";
import type { ModeKey, Task } from "./lib/mockData";

export default function App() {
  const [mode, setMode] = useState<ModeKey>("priority");
  const [drawerTab, setDrawerTab] = useState<DrawerTab>(null);
  const [tasks, setTasks] = useState<Task[]>(TASKS);

  const addTasks = (items: Task[]) => setTasks((prev) => [...items, ...prev]);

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
        <TodoHub mode={mode} tasks={tasks} setTasks={setTasks} />
        <DayPlan />
      </div>
      <Drawer tab={drawerTab} onTabChange={setDrawerTab} onAddTasks={addTasks} />
    </div>
  );
}