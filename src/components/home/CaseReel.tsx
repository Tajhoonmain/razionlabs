"use client";

import { useId, useState } from "react";

type Project = { name: string; sector: string; problem: string; solution: string };

/** Abstract before/after: cases bunched and waiting, then flowing at an even pace. */
function FlowGlyph() {
  return (
    <svg className="flow" viewBox="0 0 240 70" aria-hidden="true">
      <text x="0" y="10" className="flow__t">BEFORE</text>
      <line x1="0" y1="22" x2="240" y2="22" className="flow__rail" />
      {[8, 22, 36, 118, 126, 133, 140, 147, 154, 161, 128, 138, 150].map((x, i) => (
        <rect key={i} x={x - 3} y={(i > 9 ? 16 + (i % 2) * 2 : 22 + (i > 2 ? ((i % 3) - 1) * 4 : 0)) - 3} width="6" height="6" className="flow__wait" />
      ))}
      <text x="0" y="46" className="flow__t">AFTER</text>
      <line x1="0" y1="58" x2="240" y2="58" className="flow__rail" />
      <g className="flow__run">
        {[-28, 0, 28, 56, 84, 112, 140, 168, 196, 224].map((x) => (
          <rect key={x} x={x + 5} y="55" width="6" height="6" className="flow__ok" />
        ))}
      </g>
    </svg>
  );
}

/** One case file open at a time. Problem on the left, what we built on the right. */
export function CaseReel({ items }: { items: Project[] }) {
  const [open, setOpen] = useState(0);
  const base = useId();

  return (
    <ul className="reel">
      {items.map((p, i) => {
        const on = i === open;
        return (
          <li key={p.name} className={`reel__item${on ? " is-open" : ""}`}>
            <h3 className="reel__h">
              <button
                type="button"
                className="reel__btn"
                aria-expanded={on}
                aria-controls={`${base}-${i}`}
                id={`${base}-b${i}`}
                onClick={() => setOpen(on ? -1 : i)}
              >
                <span className="reel__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="reel__name">{p.name}</span>
                <span className="reel__sector">{p.sector}</span>
                <span className="reel__plus" aria-hidden="true" />
              </button>
            </h3>
            <div className="reel__panel" id={`${base}-${i}`} role="region" aria-labelledby={`${base}-b${i}`} inert={!on}>
              <div className="reel__inner">
                <div className="reel__cols">
                  <div>
                    <p className="reel__label reel__label--warn">The problem</p>
                    <p>{p.problem}</p>
                  </div>
                  <div>
                    <p className="reel__label">What we built</p>
                    <p>{p.solution}</p>
                  </div>
                  <FlowGlyph />
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
