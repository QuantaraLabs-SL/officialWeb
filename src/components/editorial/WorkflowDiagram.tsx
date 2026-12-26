"use client";
import { useState } from "react";
const core = [
  {
    title: "Structured intake",
    text: "Capture & validate details",
    explain:
      "Orders and enquiries enter a shared intake process with validation.",
  },
  {
    title: "Automated routing",
    text: "Assign tasks & reserve stock",
    explain: "Approved rules route work to the right person and system.",
  },
  {
    title: "System sync",
    text: "CRM, accounting & alerts",
    explain:
      "Connected tools exchange approved updates, keeping records consistent.",
  },
] as const;
export default function WorkflowDiagram() {
  const [selected, setSelected] = useState(0);
  return (
    <div
      className="diagram"
      aria-label="Illustrative connected business workflow"
    >
      <div className="diagram-head">
        <span>Operational workflow model</span>
        <span style={{ color: "#1B4B8F" }}>Inputs → Core → Visibility</span>
      </div>
      <div className="diagram-grid">
        <div className="diagram-col">
          <span className="mono">Fragmented inputs</span>
          {[
            ["Orders", "WhatsApp, PDFs, POS"],
            ["Customers", "Calls, email, walk-ins"],
            ["Inventory", "Spreadsheets, stock cards"],
            ["Reporting", "Manual daily tallies"],
          ].map(([a, b]) => (
            <div className="node input-node" key={a}>
              <b>{a}</b>
              <span>{b}</span>
            </div>
          ))}
        </div>
        <div className="diagram-col">
          <span className="mono">Coordinated workflow</span>
          <div className="core">
            <div className="core-title">Quantara workflow core</div>
            {core.map((n, i) => (
              <button
                key={n.title}
                className="node"
                type="button"
                aria-pressed={selected === i}
                onClick={() => setSelected(i)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  borderColor: selected === i ? "#1B4B8F" : undefined,
                  borderLeft: selected === i ? "3px solid #D9A55C" : undefined,
                }}
              >
                <b>
                  {i + 1}. {n.title}
                </b>
                <span>{n.text}</span>
              </button>
            ))}
            <div className="mono">Shared operational record</div>
          </div>
        </div>
        <div className="diagram-col">
          <span className="mono">Connected outputs</span>
          {[
            ["Order visibility", "Track dispatch"],
            ["Stock visibility", "Branch stock records"],
            ["Owner clarity", "Daily operational view"],
          ].map(([a, b]) => (
            <div className="node output-node" key={a}>
              <b>{a}</b>
              <span>{b}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="diagram-foot" aria-live="polite">
        {core[selected].explain}
      </div>
    </div>
  );
}
