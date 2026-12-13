import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies, caseStudiesNote } from "@/content/case-studies";
import { Breadcrumbs } from "@/components/Primitives";
import { FadeIn } from "@/components/motion/Text";
import "./case-studies.css";

export const metadata: Metadata = {
  title: "Case studies",
  description: "How Razion Labs finds where operations wait, fixes it, and measures the result.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="cs-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ href: "/case-studies", label: "Case studies" }]} />
          <p className="kicker">Case studies</p>
          <h1 className="appear">
            Find the wait. <span className="mk">Measure the fix.</span>
          </h1>
          <p className="cs-hero__lede appear" style={{ animationDelay: "0.1s" }}>
            Each case follows the same path: the problem as the team saw it, what we built, and the result measured against where they started.
          </p>
          <p className="cs-note" role="note">
            <b>Placeholder</b> {caseStudiesNote}
          </p>
        </div>
      </section>

      <section className="section cs-list" aria-label="Case studies">
        <div className="wrap">
          {caseStudies.map((c, i) => (
            <FadeIn key={c.id} className="cs">
              <article aria-labelledby={`${c.id}-title`} className="cs__inner">
                <header className="cs__head">
                  <span className="cs__n" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="cs__meta">
                    {c.client} · {c.sector}
                  </p>
                  <h2 id={`${c.id}-title`}>{c.title}</h2>
                  <p className="cs__summary">{c.summary}</p>
                  <ul className="cs__tags" aria-label="Capabilities used">
                    {c.stack.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </header>
                <div className="cs__body">
                  <div className="cs__cols">
                    <div>
                      <h3 className="cs__label cs__label--warn">The problem</h3>
                      <p>{c.challenge}</p>
                    </div>
                    <div>
                      <h3 className="cs__label">What we built</h3>
                      <p>{c.solution}</p>
                    </div>
                  </div>
                  <dl className="cs__results">
                    {c.results.map((r) => (
                      <div key={r.label}>
                        <dd>{r.value}</dd>
                        <dt>{r.label}</dt>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="section cs-cta" aria-labelledby="cs-cta-title">
        <div className="wrap">
          <div className="cs-cta__card">
            <h2 id="cs-cta-title">Have a process like these?</h2>
            <Link href="/#contact" className="btn btn--on-dark btn--lg" data-track="case_studies_discuss_project">
              Discuss a project <span className="btn__arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
