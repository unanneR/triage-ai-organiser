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