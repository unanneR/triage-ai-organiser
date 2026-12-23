import type { Task } from "./mockData";

type ApiTask = { id: string; title: string; owner: string | null; due_at: string | null; estimated_minutes: number; priority_score: number; status: string; source_ref?: string | null };

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(path, { credentials: "same-origin", headers: { "Content-Type": "application/json", ...options?.headers }, ...options });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({ error: "Request failed." })) as { error?: string };
    throw new Error(payload.error ?? "Request failed.");
  }
  return response.status === 204 ? undefined as T : response.json() as Promise<T>;
}

const formatDue = (dueAt: string | null) => dueAt ? new Intl.DateTimeFormat(undefined, { day: "2-digit", month: "short" }).format(new Date(dueAt)) : "No date";

export function taskFromApi(task: ApiTask): Task {
  const due = task.due_at ? new Date(task.due_at) : null;
  const isToday = due?.toDateString() === new Date().toDateString();
  return { id: task.id, title: task.title, owner: task.owner ?? "Me", due: formatDue(task.due_at), mins: `${task.estimated_minutes} min`, priority: task.priority_score >= 2 ? "P1" : task.priority_score >= 1 ? "P2" : "P3", bucket: isToday ? "today" : "week", done: task.status === "done", src: task.source_ref ?? undefined };
}

export async function getTasks() { const data = await request<{ tasks: ApiTask[] }>("/api/tasks"); return data.tasks.map(taskFromApi); }
export async function updateTask(id: string, patch: Record<string, unknown>) { return request(`/api/tasks/${id}`, { method: "PATCH", body: JSON.stringify(patch) }); }
export async function extractNote(rawText: string) { return request<{ extraction: unknown }>("/api/notes/extract", { method: "POST", body: JSON.stringify({ rawText, contextTag: "work" }) }); }
export async function commitNote(rawText: string, extraction: unknown) { return request<{ actionItemsCreated: number }>("/api/notes/commit", { method: "POST", body: JSON.stringify({ rawText, extraction }) }); }
