"use client";

import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Step = { title: string; text: string };

/** Delivery steps on a line that fills with the scroll; each step lights as it is reached. */
export function Pipeline({ steps }: { steps: readonly Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [lit, setLit] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });

  const update = (v: number) => {
    ref.current?.style.setProperty("--p", String(v));
    setLit(Math.min(steps.length, Math.ceil(v * steps.length)));
  };
  useMotionValueEvent(scrollYProgress, "change", update);
  // Reflect the current position on load (e.g. after a refresh mid-page).
  useEffect(() => update(scrollYProgress.get()), []); // eslint-disable-line react-hooks/exhaustive-deps

  const all = reduce ? steps.length : lit;

  return (
    <div className="pipe" ref={ref} style={reduce ? ({ "--p": 1 } as React.CSSProperties) : undefined}>
      <span className="pipe__line" aria-hidden="true">
        <span className="pipe__fill" />
      </span>
      <ol className="pipe__list">
      {steps.map((s, i) => (
        <li key={s.title} className={`pipe__step${i < all ? " is-lit" : ""}`}>
          <span className="pipe__node">{String(i + 1).padStart(2, "0")}</span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
      </ol>
    </div>
  );
}
