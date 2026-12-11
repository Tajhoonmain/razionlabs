import Link from "next/link";
import { hero, about, services, projects, steps, stepsNote, systemGroups, features, promises } from "@/content/home";
import { site } from "@/content/site";
import { FadeIn } from "@/components/motion/Text";
import { CaseTimeline } from "@/components/home/CaseTimeline";
import { SolutionsStory } from "@/components/home/SolutionsStory";
import { CaseReel } from "@/components/home/CaseReel";
import { Pipeline } from "@/components/home/Pipeline";
import { ContactForm } from "@/components/ContactForm";
import { featureVisuals } from "@/components/home/Visuals";

const storyItems = features.map((f) => {
  const Visual = featureVisuals[f.visual];
  return { id: f.id, kicker: f.kicker, title: f.title, text: f.text, points: f.points, visual: <Visual /> };
});

export default function Home() {
  return (
    <>
      {/* Hero: case timelines. Scrolling removes the wait. */}
      <section className="hero" data-hero aria-labelledby="hero-title">
        <div className="hero__stage">
          <div className="wrap hero__wrap">
            <p className="hero__kicker">{hero.badge}</p>
            <h1 id="hero-title" className="hero__title appear" style={{ animationDelay: "0.05s" }}>
              <span className="hero__l1">{hero.title}</span>
              <span className="hero__l2">{hero.accent}</span>
            </h1>
            <div className="appear" style={{ animationDelay: "0.2s" }}>
              <CaseTimeline />
            </div>
            <div className="hero__strip appear" style={{ animationDelay: "0.3s" }}>
              <p className="hero__body">{hero.body}</p>
              <div className="cta-row">
                <a href={hero.primary.href} className="btn btn--accent btn--lg" data-track="hero_discuss_project">
                  {hero.primary.label} <span className="btn__arrow" aria-hidden="true">→</span>
                </a>
                <a href={hero.secondary.href} className="btn btn--ghost btn--lg" data-track="hero_explore_capabilities">
                  {hero.secondary.label}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations: grouped by what the system does */}
      <section className="section section--tight" aria-labelledby="systems-title">
        <div className="wrap">
          <FadeIn className="section-head section-head--split">
            <div>
              <p className="kicker">Integrations</p>
              <h2 id="systems-title">Connects to the systems you already run.</h2>
            </div>
            <div className="sys__aside">
              <p>The platforms we connect to most often. Don&apos;t see yours? Ask us.</p>
              <a href="#contact" className="link-arrow">
                Ask about yours <span aria-hidden="true">→</span>
              </a>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="sys">
              {systemGroups.map((g) => (
                <div key={g.name} className="sys__col">
                  <h3>{g.name}</h3>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* About */}
      <section className="section about" aria-labelledby="about-title">
        <div className="wrap">
          <p className="kicker">{about.label}</p>
          <FadeIn>
            <h2 id="about-title" className="statement">
              {about.statement}
            </h2>
          </FadeIn>
          <dl className="stats">
            {about.stats.map((s, i) => (
              <FadeIn key={s.label} delay={i * 0.08} className="stats__item">
                <dt>
                  <span className="stats__num">{s.value}</span>
                  {s.label}
                </dt>
                <dd>{s.text}</dd>
              </FadeIn>
            ))}
          </dl>
        </div>
      </section>

      {/* Solutions */}
      <section className="section section--tint" id="solutions" aria-labelledby="solutions-title">
        <div className="wrap">
          <FadeIn className="section-head">
            <p className="kicker">Solutions</p>
            <h2 id="solutions-title">
              Four places operations lose time. <span className="mk">Four ways we win it back.</span>
            </h2>
          </FadeIn>
          <SolutionsStory items={storyItems} />
        </div>
      </section>

      {/* Services: ruled list, same language as the project case files */}
      <section className="section" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <FadeIn className="section-head section-head--split">
            <div>
              <p className="kicker">Services</p>
              <h2 id="services-title">
                Six services. <span className="mk">One engineering team.</span>
              </h2>
            </div>
            <p>From the first look at your data to software your team keeps, the same engineers carry the work through.</p>
          </FadeIn>
          <FadeIn>
            <ul className="svc">
              {services.map((s, i) => (
                <li key={s.name}>
                  <a href="#contact" className="svc__row" data-track={`service_${i + 1}_discuss`}>
                    <span className="svc__n">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{s.name}</h3>
                    <p className="svc__text">{s.text}</p>
                    <p className="svc__out">
                      <span>{s.outcome}</span>
                      <b aria-hidden="true">→</b>
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* Projects */}
      <section className="section" id="work" aria-labelledby="work-title">
        <div className="wrap">
          <FadeIn className="section-head section-head--split">
            <div>
              <p className="kicker">Projects</p>
              <h2 id="work-title">
                The kind of work <span className="mk">we deliver.</span>
              </h2>
            </div>
            <div className="sys__aside">
              <p>Typical engagements, described plainly.</p>
              <Link href="/case-studies" className="link-arrow" data-track="projects_case_studies">
                See case studies <span aria-hidden="true">→</span>
              </Link>
            </div>
          </FadeIn>
          <FadeIn>
            <CaseReel items={projects} />
          </FadeIn>
        </div>
      </section>

      {/* Process */}
      <section className="section stage" id="process" data-dark aria-labelledby="process-title">
        <div className="wrap">
          <FadeIn className="section-head section-head--split">
            <div>
              <p className="kicker">How we deliver</p>
              <h2 id="process-title">Five steps, measured from day one.</h2>
            </div>
            <p>{stepsNote}</p>
          </FadeIn>
          <Pipeline steps={steps} />
        </div>
      </section>

      {/* Why */}
      <section className="section why" aria-labelledby="why-title">
        <div className="wrap">
          <FadeIn className="section-head">
            <p className="kicker">Why Razion Labs</p>
            <h2 id="why-title">
              Built to be measured, <span className="mk">used, and kept.</span>
            </h2>
          </FadeIn>
          <ol className="why__list">
            {promises.map((p, i) => (
              <FadeIn as="li" key={p.title} delay={i * 0.1} className="why__item">
                <span className="why__num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </FadeIn>
            ))}
          </ol>
        </div>
      </section>

      {/* Contact */}
      <section className="cta block-accent" id="contact" aria-labelledby="cta-title">
        <div className="wrap cta__grid">
          <div className="cta__copy">
            <p className="kicker">Start here</p>
            <h2 id="cta-title">Engineers ready to start on your process.</h2>
            <p className="cta__lead">Tell us about the process or system you want to improve. An engineer replies within two working days.</p>
            <a href={`mailto:${site.email}`} className="cta__mail" data-track="cta_email">
              {site.email}
            </a>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
