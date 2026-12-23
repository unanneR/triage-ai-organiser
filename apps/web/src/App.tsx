import { useEffect, useState } from "react";
import TopBar from "./components/TopBar";
import NotesColumn from "./components/NotesColumn";
import TodoHub from "./components/TodoHub";
import DayPlan from "./components/DayPlan";
import Drawer from "./components/Drawer";
import type { DrawerTab } from "./components/Drawer";
import { TASKS } from "./lib/mockData";
import type { ModeKey, Task } from "./lib/mockData";
import LoginPage from "./components/LoginPage";
import CaptureDialog from "./components/CaptureDialog";
import { getTasks, updateTask } from "./lib/api";

type User = { id: string; email: string };

export default function App() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [mode, setMode] = useState<ModeKey>("priority");
  const [drawerTab, setDrawerTab] = useState<DrawerTab>(null);
  const [tasks, setTasks] = useState<Task[]>(TASKS);
  const [captureOpen, setCaptureOpen] = useState(false);

  const addTasks = (items: Task[]) => setTasks((prev) => [...items, ...prev]);
  const signOut = async () => {
    await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
    setUser(null);
  };

  useEffect(() => {
    fetch("/api/auth/me", { credentials: "same-origin" })
      .then((response) => response.ok ? response.json() as Promise<{ user: User | null }> : { user: null })
      .then(({ user: sessionUser }) => setUser(sessionUser))
      .catch(() => setUser(null));
  }, []);

  const refreshTasks = () => getTasks().then(setTasks).catch(() => undefined);
  useEffect(() => { if (user) void refreshTasks(); }, [user]);
  const toggleTask = (task: Task) => {
    void updateTask(task.id, { status: task.done ? "todo" : "done" }).catch(() => refreshTasks());
  };

  if (user === undefined) return <main className="auth-page"><p className="mono">Loading your workspace…</p></main>;
  if (!user) return <LoginPage onAuthenticated={setUser} />;

  return (
    <div className="desk">
      <TopBar
        mode={mode}
        onModeChange={setMode}
        drawerTab={drawerTab}
        onDrawerChange={setDrawerTab}
        userEmail={user.email}
        onSignOut={signOut}
        onCapture={() => setCaptureOpen(true)}
      />
      <div className="main">
        <NotesColumn onAddTasks={addTasks} />
        <TodoHub mode={mode} tasks={tasks} setTasks={setTasks} onToggleTask={toggleTask} />
        <DayPlan />
      </div>
      <Drawer tab={drawerTab} onTabChange={setDrawerTab} onAddTasks={addTasks} />
      {captureOpen && <CaptureDialog onClose={() => setCaptureOpen(false)} onCommitted={refreshTasks} />}
    </div>
  );
}
