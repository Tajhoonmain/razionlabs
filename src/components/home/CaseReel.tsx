"use client";

import { useId, useState } from "react";

type Project = { name: string; sector: string; problem: string; solution: string };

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
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
