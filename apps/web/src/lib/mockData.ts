export type ModeKey = "procrastination" | "tight" | "priority" | "work" | "life";

export interface ModeSuggestion {
  title: string;
  why: string;
  time: string;
  steps: string[];
}

export const MODES: Record<ModeKey, ModeSuggestion> = {
  procrastination: {
    title: "Write the three-line summary for Lerato",
    why: "It is the smallest step on the list, so starting here gets you past the blank page. The full pricing work can follow.",
    time: "Est. 15 min",
    steps: [
      "Open the call notes and pick the three decisions",
      "Write one sentence per decision",
      "Paste into the email draft",
    ],
  },
  tight: {
    title: "Send the pricing sheet before 17:00",
    why: "You have two hours between meetings. This is the only item that unblocks someone else today.",
    time: "Est. 35 min",
    steps: ["Update the three price lines", "Export to PDF", "Send with a two-line cover note"],
  },
  priority: {
    title: "Send the pricing sheet to Lerato before the client's Monday review",
    why: "It unblocks the pilot decision, it is due 23 Dec, and you have a clear 9:00 block. Starting with the smallest step keeps momentum.",
    time: "Est. 35 min",
    steps: [
      "Check the seat count in the draft",
      "Update the three price lines",
      "Export to PDF and send with a cover note",
    ],
  },
  work: {
    title: "Finish the Q1 hiring brief review",
    why: "Thabo is waiting on your comments, and the brief is the input for the January interviews.",
    time: "Est. 60 min",
    steps: [
      "Read the brief once without editing",
      "Mark the two open questions",
      "Leave comments on the role scope",
    ],
  },
  life: {
    title: "Book the dentist and move Saturday's run",
    why: "Both need a phone call during working hours, so it is cheaper to do them now than later in the week.",
    time: "Est. 10 min",
    steps: ["Call the dentist's office", "Move the Saturday run in the calendar"],
  },
};

export type GoalState = "suggested" | "confirmed" | "rejected";
export type Horizon = "short" | "year";

export interface Goal {
  id: number;
  title: string;
  sub: string;
  state: GoalState;
  path: [title: string, due: string][];
  editing?: boolean;
}

export const GOALS: Record<Horizon, Goal[]> = {
  short: [
    {
      id: 1,
      title: "Launch the client pilot",
      sub: "Target · 31 Jan · 6 weeks",
      state: "suggested",
      path: [
        ["Send pricing sheet", "23 Dec"],
        ["Sign off data-residency clause", "07 Jan"],
        ["Run kickoff with Lerato's team", "12 Jan"],
      ],
    },
    {
      id: 2,
      title: "Clear the inbox backlog",
      sub: "Target · 31 Dec · 10 days",
      state: "suggested",
      path: [
        ["Triage 120 flagged emails", "23 Dec"],
        ["Set up two auto-filters", "27 Dec"],
      ],
    },
    {
      id: 3,
      title: "Plan the Joburg offsite",
      sub: "Target · 15 Jan · 3 weeks",
      state: "confirmed",
      path: [
        ["Book flights", "22 Dec"],
        ["Confirm venue and catering", "04 Jan"],
      ],
    },
  ],
  year: [
    {
      id: 4,
      title: "Move into a team-lead role",
      sub: "Target · Q3 2027 · 9 months",
      state: "suggested",
      path: [
        ["Finish the leadership course", "Mar"],
        ["Run two projects end to end", "Jun"],
        ["Request a promotion review", "Aug"],
      ],
    },
    {
      id: 5,
      title: "Build a six-month savings buffer",
      sub: "Target · Dec 2027 · 12 months",
      state: "suggested",
      path: [
        ["Automate monthly transfers", "Jan"],
        ["Review subscriptions", "Feb"],
        ["Midpoint check-in", "Jun"],
      ],
    },
  ],
};

export type Stage = "Saved" | "Applied" | "Interview" | "Offer";
export const STAGES: Stage[] = ["Saved", "Applied", "Interview", "Offer"];

export interface Job {
  co: string;
  role: string;
  due: string;
  stage: Stage;
  fresh?: boolean;
}

export const JOBS: Job[] = [
  { co: "Northwind Studio", role: "Product Designer", due: "09 Jan", stage: "Interview" },
  { co: "Kopano Health", role: "Operations Lead", due: "14 Jan", stage: "Applied" },
  { co: "Fieldnote", role: "Senior PM", due: "18 Jan", stage: "Saved" },
  { co: "Lumen Energy", role: "Strategy Analyst", due: "30 Jan", stage: "Offer" },
];

export const SAMPLES: Job[] = [
  { co: "Atlas Logistics", role: "Programme Manager", due: "25 Jan", stage: "Saved" },
  { co: "Harbour & Co", role: "UX Researcher", due: "28 Jan", stage: "Saved" },
  { co: "Stellar Labs", role: "Product Owner", due: "02 Feb", stage: "Saved" },
];

export type Bucket = "today" | "week";

export interface Task {
  id: string;
  title: string;
  owner: string;
  due: string;
  mins: string;
  priority: "P1" | "P2" | "P3";
  bucket: Bucket;
  done: boolean;
  src?: string; 
}

export const TASKS: Task[] = [
  { id: "1", title: "Reply to the procurement questionnaire", owner: "Me", due: "21 Dec", mins: "25 min", priority: "P1", bucket: "today", done: false },
  { id: "2", title: "Approve Naledi's invoice batch", owner: "Naledi", due: "21 Dec", mins: "10 min", priority: "P2", bucket: "today", done: false },
  { id: "3", title: "Draft the Q1 hiring brief", owner: "Thabo", due: "07 Jan", mins: "90 min", priority: "P1", bucket: "week", done: false },
  { id: "4", title: "Review the security FAQ with legal", owner: "Naledi", due: "08 Jan", mins: "30 min", priority: "P2", bucket: "week", done: false },
  { id: "5", title: "Book flights for the Joburg offsite", owner: "Me", due: "22 Dec", mins: "15 min", priority: "P3", bucket: "today", done: false },
  { id: "6", title: "Send thank-you notes to the pilot team", owner: "Me", due: "19 Dec", mins: "10 min", priority: "P3", bucket: "today", done: true },
];

export interface ActionItem {
  id: number;
  title: string;
  owner: string;
  due: string;
  choice: "approve" | "edit" | null;
}

export const NOTE = {
  date: "18 Dec",
  length: "42 min call",
  title: "Onboarding call with Lerato Mokoena",
  summary:
    "Lerato wants the pilot live by mid-January and is happy with the three-tier pricing. Open question: whether finance can sign off the data-residency clause before the holidays. Two deliverables were promised, both are on the list below.",
};

export const ACTIONS: ActionItem[] = [
  { id: 1, title: "Send revised pricing sheet with the pilot tier", owner: "Thabo", due: "23 Dec", choice: "approve" },
  { id: 2, title: "Confirm data-residency wording with finance", owner: "Naledi", due: "07 Jan", choice: "edit" },
  { id: 3, title: "Book a 30-min kickoff for the week of 5 Jan", owner: "Me", due: "29 Dec", choice: "approve" },
  { id: 4, title: "Share the onboarding checklist in the client folder", owner: "Thabo", due: "30 Dec", choice: null },
];

export const QUEUE = [
  { title: "Supplier renewal — terms", meta: "Staged 19 Dec · 2 actions" },
  { title: "Team retro, sprint 14", meta: "Staged 17 Dec · 5 actions" },
];

export type SlotKind = "rem" | "ai" | "locked";
export interface Slot {
  time: string;
  title: string;
  meta: string;
  kind: SlotKind;
  now?: boolean;
}

export const SLOTS: Slot[] = [
  { time: "08:30", title: "Morning review", meta: "Reminder · 5 min", kind: "rem" },
  { time: "09:00", title: "Deep focus · Pilot pricing", meta: "AI placed · 90 min", kind: "ai" },
  { time: "10:30", title: "Team standup", meta: "Fixed · 30 min", kind: "locked" },
  { time: "11:00", title: "Client call · Lerato", meta: "Fixed · 45 min", kind: "locked" },
  { time: "12:30", title: "Lunch, and step away", meta: "Reminder · 12:20", kind: "rem" },
  { time: "14:00", title: "Approvals and invoices", meta: "AI placed · 60 min", kind: "ai", now: true },
  { time: "16:30", title: "Send invoices before 17:00", meta: "Reminder · Due today", kind: "rem" },
];

export type TriageAction = "Reply" | "Delegate" | "Archive";
export interface Mail {
  id: number;
  from: string;
  time: string;
  text: string;
  action: TriageAction | null;
}

export const MAILS: Mail[] = [
  { id: 1, from: "Thandi · Vendor desk", time: "09:12", text: "Invoice 4471 needs a PO number before payment.", action: null },
  { id: 2, from: "Lerato Mokoena", time: "08:40", text: "Thanks for the call, can we see the pilot tier this week?", action: "Reply" },
  { id: 3, from: "Calendar · Booking system", time: "Yesterday", text: "Your 14 Jan room hold expires on 30 Dec.", action: "Delegate" },
];
