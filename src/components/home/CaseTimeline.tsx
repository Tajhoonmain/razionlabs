"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Case timelines, the signature chart of process mining: one bar per order,
 * time running left to right. Hatched orange is time spent waiting for
 * approval. Scrolling through the hero removes most of that wait and the
 * whole chart tightens. All numbers are illustrative.
 *
 * The geometry is pure CSS (custom properties), so scrolling only updates
 * one variable (--p) and the readout text.
 */

const ROWS = 16;
const AXIS = 22; // days shown
const UNIT = 100 / AXIS; // % of width per day
const REMOVED = 0.82; // share of the wait removed at full scroll

const cases = Array.from({ length: ROWS }, (_, i) => ({
  id: 4801 + i * 7,
  s: i * 0.6 + ((i * 13) % 5) * 0.08,
  W: 3 + (((i * 37) % 11) / 11) * 3.2,
  d0: 0.5 + (i % 3) * 0.1,
  d1: 0.9 + ((i * 7) % 4) * 0.12,
  d2: 0.4 + ((i * 5) % 3) * 0.1,
  d3: 1.2 + ((i * 3) % 4) * 0.15,
}));
const PAID = 0.3;
const avgWait = cases.reduce((a, c) => a + c.W, 0) / ROWS;
const avgWork = cases.reduce((a, c) => a + c.d0 + c.d1 + c.d2 + c.d3 + PAID, 0) / ROWS;
const cycle = (p: number) => avgWork + avgWait * (1 - REMOVED * p);

const css = (v: Record<string, number | string>) => v as React.CSSProperties;

export function CaseTimeline() {
  const rootRef = useRef<HTMLDivElement>(null);
  const cycleRef = useRef<HTMLSpanElement>(null);
  const pRef = useRef(0);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const host = root?.closest<HTMLElement>("[data-hero]");
    if (!root || !host) return;
    const update = () => {
      const r = host.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const raw = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      const t = Math.min(1, Math.max(0, (raw - 0.08) / 0.7));
      const p = t * t * (3 - 2 * t);
      pRef.current = p;
      root.style.setProperty("--p", p.toFixed(4));
      if (cycleRef.current) cycleRef.current.textContent = cycle(p).toFixed(1);
      host.dataset.fixed = p > 0.6 ? "1" : "0";
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const hovered = hover === null ? null : cases[hover];
  const waited = hovered ? (hovered.W * (1 - REMOVED * pRef.current)).toFixed(1) : null;

  return (
    <div className="tl" ref={rootRef} style={css({ "--p": 0 })}>
      <div className="tl__chart" aria-hidden="true" onPointerLeave={() => setHover(null)}>
        <div className="tl__marks" style={css({ "--s": cases[0].s, "--W": cases[0].W, "--b": cases[0].d0 + cases[0].d1, "--u": `${UNIT}%` })}>
          <span className="tl__mark tl__mark--start">Ordered</span>
          <span className="tl__mark tl__mark--wait">Waiting for approval</span>
          <span className="tl__mark tl__mark--after" style={css({ "--a": 0 })}>Approved</span>
          <span className="tl__mark tl__mark--after" style={css({ "--a": cases[0].d2 + cases[0].d3 })}>Paid</span>
        </div>
        {cases.map((c, i) => (
          <div
            key={c.id}
            className={`tl__row${hover === i ? " is-on" : ""}`}
            style={css({ "--s": c.s, "--W": c.W, "--b": c.d0 + c.d1, "--u": `${UNIT}%` })}
            onPointerEnter={() => setHover(i)}
            onClick={() => setHover(i)}
          >
            <span className="tl__seg tl__seg--work" style={css({ "--a": 0, "--d": c.d0 })} />
            <span className="tl__seg tl__seg--work" style={css({ "--a": c.d0, "--d": c.d1 })} />
            <span className="tl__seg tl__seg--wait" />
            <span className="tl__seg tl__seg--step tl__seg--after" style={css({ "--a": 0, "--d": c.d2 })} />
            <span className="tl__seg tl__seg--work tl__seg--after" style={css({ "--a": c.d2, "--d": c.d3 })} />
            <span className="tl__seg tl__seg--done tl__seg--after" style={css({ "--a": c.d2 + c.d3, "--d": PAID })} />
          </div>
        ))}
        <ul className="tl__axis">
          {[0, 5, 10, 15, 20].map((d) => (
            <li key={d} style={{ left: `${d * UNIT}%` }}>
              {d}
              {d === 20 ? " days" : ""}
            </li>
          ))}
        </ul>
      </div>

      <div className="tl__foot">
        <p className="tl__read" aria-hidden="true">
          <span className="tl__label">Average time from order to payment</span>
          <span className="tl__num">
            <span ref={cycleRef}>{cycle(0).toFixed(1)}</span>
            <small>days</small>
          </span>
        </p>
        <p className="tl__how" aria-hidden="true">
          {hovered ? (
            <span>
              <b>Order {hovered.id}:</b> waited {waited} days for approval before anyone could act on it.
            </span>
          ) : (
            <>
              <span className="tl__how-a">
                <b>How to read this.</b> Each bar is one customer order, from placed to paid. Black is time spent working on it. Orange is time it
                sits waiting for approval. <b>Scroll to remove the wait.</b>
              </span>
              <span className="tl__how-b">
                <b>Same orders, wait removed.</b> The average falls from {cycle(0).toFixed(1)} to {cycle(1).toFixed(1)} days. Finding waits like
                this, and removing them, is the work we do.
              </span>
            </>
          )}
        </p>
        <ul className="tl__legend" aria-hidden="true">
          <li><i className="tl__k tl__k--work" />Working on it</li>
          <li><i className="tl__k tl__k--wait" />Waiting</li>
          <li><i className="tl__k tl__k--step" />Approval step</li>
        </ul>
        <p className="tl__note" aria-hidden="true">Illustrative data. Hover a bar to see one order.</p>
      </div>
      <p className="visually-hidden">
        An illustrative chart of order timelines. Orders spend several days waiting for approval. As you scroll, most of that waiting is removed and
        the average cycle time falls from about {cycle(0).toFixed(0)} days to about {cycle(1).toFixed(0)} days.
      </p>
    </div>
  );
}
