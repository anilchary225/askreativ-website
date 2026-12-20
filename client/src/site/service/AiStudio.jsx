import { useState } from "react";
import { Bot, Clock, UserCheck, MessageSquare } from "lucide-react";

const scenarios = [
  {
    id: "hours",
    label: "After-hours pricing & scope",
    customer: "Hi, I need a new website for my clinic. Can you share how long it takes and what’s included?",
    assistant:
      "Thanks for reaching out! A custom clinic website with appointment booking typically takes 3–5 weeks, including UI/UX design, mobile optimisation, and SEO setup. Would you like me to book a 15-minute discovery call tomorrow?",
    action: "Logged lead in CRM · Tagged: Healthcare / Website · Offered morning slot",
    handover: false,
  },
  {
    id: "order",
    label: "Document / quote status",
    customer: "We sent our floor plan PDF yesterday for an ERP quote—has anyone reviewed it?",
    assistant:
      "I’ve found your submission from yesterday and notified the Solutions Lead assigned to your account. They will share the milestone estimate by 4:00 PM today.",
    action: "Matched CRM record #412 · Pinged Solutions Lead on Slack/Email",
    handover: true,
  },
  {
    id: "complex",
    label: "Complex custom request",
    customer: "We need multi-warehouse ERP sync with custom GST rules across 4 states—can you give an exact price now?",
    assistant:
      "Multi-branch GST and warehouse sync requires a quick technical review so we don’t guess. I’ve passed your requirements to our ERP Architect for a direct call.",
    action: "Human Handover Triggered · Priority follow-up task created with full summary",
    handover: true,
  },
];

export default function AiStudio() {
  const [scenarioId, setScenarioId] = useState("hours");
  const [weeklyLeads, setWeeklyLeads] = useState(60);

  const active = scenarios.find((s) => s.id === scenarioId) || scenarios[0];
  const hoursSaved = Math.round((weeklyLeads * 6) / 60);

  return (
    <section id="interactive-lab" className="svc-section svc-lab">
      <div className="svc-shell">
        <div className="svc-lab-header">
          <div>
            <span className="svc-eyebrow">Simulated AI Assistant &amp; Handover</span>
            <h2>See how automated replies qualify leads and escalate to humans</h2>
            <p>
              Select a customer question below to inspect the simulated response, CRM action, and
              human-handover trigger.
            </p>
          </div>
          <span className="mkt-illustrative-badge">Simulated demo · Not a live AI service</span>
        </div>

        <div className="ai-grid">
          <div className="ai-chat-card">
            <div className="seo-kw-chips" role="group" aria-label="Sample customer questions">
              {scenarios.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  aria-pressed={scenarioId === sc.id}
                  onClick={() => setScenarioId(sc.id)}
                >
                  <MessageSquare size={13} aria-hidden="true" /> {sc.label}
                </button>
              ))}
            </div>

            <div className="ai-thread">
              <div className="ai-msg is-user">
                <small>Customer · 10:34 PM</small>
                <p>{active.customer}</p>
              </div>
              <div className="ai-msg is-bot">
                <small>
                  <Bot size={13} aria-hidden="true" /> Approved Knowledge Assistant
                </small>
                <p>{active.assistant}</p>
              </div>
            </div>

            <div className={active.handover ? "ai-action-bar is-handover" : "ai-action-bar"}>
              <UserCheck size={16} aria-hidden="true" />
              <span>{active.action}</span>
            </div>
          </div>

          <div className="ai-calc-card">
            <div className="web-control-group">
              <div className="mkt-budget-head">
                <small>Weekly Enquiries (Illustrative)</small>
                <strong>{weeklyLeads} / wk</strong>
              </div>
              <input
                type="range"
                min="15"
                max="300"
                step="15"
                value={weeklyLeads}
                aria-label="Weekly enquiry volume"
                onChange={(e) => setWeeklyLeads(Number(e.target.value))}
                className="mkt-slider"
              />
            </div>

            <div className="ai-time-box">
              <Clock size={20} aria-hidden="true" />
              <div>
                <strong>~{hoursSaved} hrs / week saved (Illustrative)</strong>
                <small>Based on ~6 mins saved per enquiry on triage, FAQ reply &amp; CRM entry</small>
              </div>
            </div>

            <div className="ai-compare-list">
              <div>
                <small>Manual Process</small>
                <p>Wait until morning → read chat → copy to sheet → reply → forget follow-up.</p>
              </div>
              <div>
                <small>Automated + Human Approval</small>
                <p>Instant approved answer → CRM logged → team notified only for qualified/complex cases.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
