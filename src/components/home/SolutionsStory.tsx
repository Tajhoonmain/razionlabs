"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Item = { id: string; kicker: string; title: string; text: string; points: readonly string[]; visual: ReactNode };

/**
 * Sticky index on the left that follows the reader through four solution
 * areas on the right. Without JS the index is just anchor links.
 */
export function SolutionsStory({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number(e.target.getAttribute("data-i")));
        }
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="story">
      <nav className="story__index" aria-label="Solution areas">
        <ol>
          {items.map((it, i) => (
            <li key={it.id}>
              <a href={`#sol-${it.id}`} aria-current={i === active ? "true" : undefined} className="story__link">
                <span className="story__num">{String(i + 1).padStart(2, "0")}</span>
                <span>{it.kicker}</span>
              </a>
            </li>
          ))}
        </ol>
        <p className="story__count" aria-hidden="true">
          <b>{String(active + 1).padStart(2, "0")}</b> / {String(items.length).padStart(2, "0")}
        </p>
      </nav>

      <div className="story__items">
        {items.map((it, i) => (
          <article
            key={it.id}
            id={`sol-${it.id}`}
            data-i={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className="story__item"
            aria-labelledby={`f-${it.id}`}
          >
            <p className="kicker">{it.kicker}</p>
            <h3 id={`f-${it.id}`}>{it.title}</h3>
            <p className="story__text">{it.text}</p>
            <ul className="ticks">
              {it.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="story__visual">{it.visual}</div>
          </article>
        ))}
      </div>
    </div>
  );
}
