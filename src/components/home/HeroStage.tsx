"use client";

import Link from "next/link";
import { useCallback, useId, useState } from "react";

export type StageItem = { title: string; text: string; href: string };
export type StageGroup = { id: string; label: string; items: readonly StageItem[] };

/** Soft colour palettes for the orbs: [highlight shade, body shade, glow]. Decorative only. */
const PALETTES = [
  ["#d6fff9", "#19c9b6", "#0a6f9e"],
  ["#dbe8ff", "#5b8cff", "#3a2fb8"],
  ["#ffe6cf", "#ff9a62", "#c2410c"],
  ["#f0defc", "#b98af0", "#5b2cae"],
  ["#d9fbe4", "#58d68d", "#0f7a4a"],
  ["#ffe0e6", "#ff7f9c", "#a3153e"],
] as const;

const mid = (n: number) => Math.floor((n - 1) / 2);

/** Category tabs over a row of gradient orbs. The centre one is described; the rest invite a click. */
export function HeroStage({ groups }: { groups: readonly StageGroup[] }) {
  const [tab, setTab] = useState(0);
  const [idx, setIdx] = useState(mid(groups[0].items.length));
  const uid = useId();
  const group = groups[tab];
  const n = group.items.length;

  const go = useCallback((i: number) => setIdx(Math.max(0, Math.min(n - 1, i))), [n]);
  const pick = (t: number) => {
    setTab(t);
    setIdx(mid(groups[t].items.length));
  };

  return (
    <div className="stage" role="region" aria-roledescription="carousel" aria-label="What we build">
      <div className="seg" role="tablist" aria-label="Browse by">
        {groups.map((g, t) => (
          <button
            key={g.id}
            type="button"
            role="tab"
            id={`${uid}-t${t}`}
            aria-selected={t === tab}
            aria-controls={`${uid}-p`}
            tabIndex={t === tab ? 0 : -1}
            className={`seg__tab${t === tab ? " is-on" : ""}`}
            onClick={() => pick(t)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") pick((t + 1) % groups.length);
              if (e.key === "ArrowLeft") pick((t + groups.length - 1) % groups.length);
            }}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div
        className="car"
        id={`${uid}-p`}
        role="tabpanel"
        aria-labelledby={`${uid}-t${tab}`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(idx + 1);
          if (e.key === "ArrowLeft") go(idx - 1);
        }}
      >
        {group.items.map((it, i) => {
          const o = i - idx;
          const on = o === 0;
          const pal = PALETTES[(i + tab * 2) % PALETTES.length];
          const style = {
            "--o": o,
            "--s": on ? 1 : Math.abs(o) === 1 ? 0.62 : 0.42,
            "--a": on ? 1 : Math.abs(o) === 1 ? 0.8 : Math.abs(o) === 2 ? 0.35 : 0,
            "--p1": pal[0],
            "--p2": pal[1],
            "--p3": pal[2],
          } as React.CSSProperties;
          return (
            <div key={it.title} className={`slide${on ? " is-on" : ""}`} style={style} aria-hidden={Math.abs(o) > 2 ? true : undefined}>
              <button
                type="button"
                className="orb"
                tabIndex={on ? -1 : 0}
                aria-label={on ? undefined : `Show ${it.title}`}
                aria-hidden={on ? true : undefined}
                onClick={() => go(i)}
              />
              <div className="slide__copy" aria-hidden={on ? undefined : true}>
                <h3>
                  <Link href={it.href} tabIndex={on ? 0 : -1} data-track="hero_stage_item">
                    {it.title} <span aria-hidden="true">↗</span>
                  </Link>
                </h3>
                <p>{it.text}</p>
              </div>
            </div>
          );
        })}
        <button type="button" className="car__nav car__nav--prev" onClick={() => go(idx - 1)} disabled={idx === 0} aria-label="Previous">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4l-6 6 6 6" /></svg>
        </button>
        <button type="button" className="car__nav car__nav--next" onClick={() => go(idx + 1)} disabled={idx === n - 1} aria-label="Next">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 4l6 6-6 6" /></svg>
        </button>
      </div>
    </div>
  );
}
