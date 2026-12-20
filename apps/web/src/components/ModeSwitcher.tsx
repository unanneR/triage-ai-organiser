import type { ModeKey } from "../lib/mockData";

const LABELS: Record<ModeKey, string> = {
  procrastination: "Procrastination",
  tight: "Tight Schedule",
  priority: "Priority",
  work: "Work",
  life: "Life",
};

interface Props {
  mode: ModeKey;
  onChange: (m: ModeKey) => void;
}

export default function ModeSwitcher({ mode, onChange }: Props) {
  return (
    <nav className="modes" aria-label="Mode">
      {(Object.keys(LABELS) as ModeKey[]).map((key) => (
        <button
          key={key}
          className="mode"
          aria-pressed={mode === key}
          onClick={() => onChange(key)}
        >
          {LABELS[key]}
        </button>
      ))}
    </nav>
  );
}