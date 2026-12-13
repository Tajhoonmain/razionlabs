import Link from "next/link";
import { services, steps, features, promises } from "@/content/home";
import { featureVisuals } from "./Visuals";

const ORB_TINTS = ["#19c9b6", "#5b8cff", "#ff9a62", "#b98af0", "#58d68d", "#ff7f9c"];

export function ServicesGrid() {
  return (
    <ul className="cells cells--3 svc">
      {services.map((s, i) => (
        <li key={s.name}>
          <Link href="/#contact" className="cell svc__cell" data-track={`service_${i + 1}_discuss`}>
            <span className="mini-orb" style={{ "--tint": ORB_TINTS[i % ORB_TINTS.length] } as React.CSSProperties} aria-hidden="true" />
            <h3>{s.name}</h3>
            <p>{s.text}</p>
            <span className="svc__out">
              {s.outcome} <b aria-hidden="true">↗</b>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SolutionCards() {
  return (
    <div className="cards">
      {features.map((f) => {
        const Visual = featureVisuals[f.visual];
        return (
          <div key={f.id} className="cards__item">
            <article className="card" aria-labelledby={`${f.id}-t`}>
              <p className="card__kicker">{f.kicker}</p>
              <h3 id={`${f.id}-t`}>{f.title}</h3>
              <p className="card__text">{f.text}</p>
              <div className="card__vis">
                <Visual />
              </div>
            </article>
          </div>
        );
      })}
    </div>
  );
}

export function StepsGrid() {
  return (
    <ol className="cells cells--5 steps">
      {steps.map((s, i) => (
        <li key={s.title} className="cell">
          <span className="num-pill">{String(i + 1).padStart(2, "0")}</span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function WhyGrid() {
  return (
    <ul className="cells cells--3 why">
      {promises.map((p) => (
        <li key={p.title} className="cell">
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Closing band for inner pages: sends visitors to the contact form on the home page. */
export function CtaBand({ title = "Have a process in mind?", track }: { title?: string; track: string }) {
  return (
    <section className="section cs-cta" aria-labelledby="band-title">
      <div className="wrap">
        <div className="cs-cta__card">
          <h2 id="band-title">{title}</h2>
          <Link href="/#contact" className="btn btn--on-dark btn--lg" data-track={track}>
            Discuss a project <span className="btn__arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
