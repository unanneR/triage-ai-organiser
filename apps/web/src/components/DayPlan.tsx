import { useState } from "react";
import { MAILS, SLOTS } from "../lib/mockData";
import type { Mail, TriageAction } from "../lib/mockData";

const LockIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 018 0v4" />
  </svg>
);

export default function DayPlan() {
  const [expanded, setExpanded] = useState(true);
  const [mails, setMails] = useState<Mail[]>(MAILS);
  const setTriage = (id: number, action: TriageAction) =>
    setMails((previous) => previous.map((mail) => (mail.id === id ? { ...mail, action } : mail)));

  return (
    <section className="col" aria-label="Day plan and reminders">
      <div className="col-head"><h2>Day Plan &amp; Reminders</h2><span className="date-line">SUN 20 DEC</span></div>
      <div className="timeline">
        {SLOTS.map((slot) => (
          <div className="slot" key={`${slot.time}-${slot.title}`}>
            {slot.now && <span className="now-dot" aria-label="Current time"></span>}
            <div className="time">{slot.time}</div>
            <div className={`ev ${slot.kind}${slot.now ? " now" : ""}`}>
              {slot.kind === "locked" && <span className="lock mono" style={{ color: "#fff" }}><LockIcon />Locked</span>}
              <b style={slot.kind === "locked" ? { marginTop: 4 } : undefined}>{slot.title}</b>
              <span className="mono">{slot.meta}</span>
            </div>
          </div>
        ))}
      </div>

      <div className={`gmail${expanded ? "" : " closed"}`}>
        <button className="gmail-h" aria-expanded={expanded} onClick={() => setExpanded((value) => !value)}>
          <b>Gmail Triage (v2)</b><span className="count">6</span>
          <svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
        </button>
        <div className="gmail-body">
          {mails.map((mail) => (
            <div className="mail" key={mail.id}>
              <div className="from">{mail.from}<span>{mail.time}</span></div>
              <p>{mail.text}</p>
              <div className="triage">
                {(["Reply", "Delegate", "Archive"] as TriageAction[]).map((action) => (
                  <button key={action} aria-pressed={mail.action === action} onClick={() => setTriage(mail.id, action)}>{action}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
