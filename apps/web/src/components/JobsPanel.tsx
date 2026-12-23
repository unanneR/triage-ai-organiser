import { useState } from "react";
import { JOBS, SAMPLES, STAGES } from "../lib/mockData";
import type { Job, Stage, Task } from "../lib/mockData";

const STAGE_CLASS: Record<Stage, string> = {
  Saved: "",
  Applied: "sug",
  Interview: "amb",
  Offer: "ok",
};

interface Props {
  onAddTasks: (items: Task[]) => void;
}

export default function JobsPanel({ onAddTasks }: Props) {
  const [jobs, setJobs] = useState<Job[]>(JOBS);
  const [sampleIx, setSampleIx] = useState(0);

  const advance = (i: number) =>
    setJobs((prev) =>
      prev.map((j, idx) =>
        idx === i ? { ...j, stage: STAGES[(STAGES.indexOf(j.stage) + 1) % STAGES.length] } : j
      )
    );

  const extract = () => {
    const s = SAMPLES[sampleIx % SAMPLES.length];
    setSampleIx(sampleIx + 1);
    setJobs((prev) => [{ ...s, fresh: true }, ...prev.map((j) => ({ ...j, fresh: false }))]);
    const mk = (title: string, mins: string, n: number): Task => ({
      id: `${Date.now()}-${n}`,
      title,
      owner: "Me",
      due: s.due,
      mins,
      priority: "P2",
      bucket: "week",
      done: false,
      src: "Job",
    });
    onAddTasks([mk(`Tailor CV for ${s.co}`, "45 min", 0), mk(`Research ${s.co}, draft cover note`, "30 min", 1)]);
  };

  return (
    <div>
      <button className="extract" onClick={extract}>+ Extract from Job Post</button>

      <div className="pipe-sum">
        {STAGES.map((n) => (
          <div key={n}>
            <b>{jobs.filter((j) => j.stage === n).length}</b>
            <span className="mono" style={{ fontSize: 10 }}>{n}</span>
          </div>
        ))}
      </div>

      {jobs.map((j, i) => (
        <div className={"job" + (j.fresh ? " fresh" : "")} key={j.co + j.role}>
          <div className="jh">
            <div>
              <b>{j.co}</b>
              <div className="role">{j.role}</div>
            </div>
            <button
              className={`stage stage-btn ${STAGE_CLASS[j.stage]}`}
              title="Click to move to the next stage"
              onClick={() => advance(i)}
            >
              {j.stage}
            </button>
          </div>
          <div className="jf">
            <span className="mono">Deadline · {j.due}</span>
            <span className="mono">{j.fresh ? "2 prep tasks added" : "Prep in hub"}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
