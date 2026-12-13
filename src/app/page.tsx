import Link from "next/link";
import { hero, about, services, solutions, projects, steps, stepsNote, systemGroups } from "@/content/home";
import { site } from "@/content/site";
import { FadeIn } from "@/components/motion/Text";
import { HeroStage, type StageGroup } from "@/components/home/HeroStage";
import { CaseReel } from "@/components/home/CaseReel";
import { ContactForm } from "@/components/ContactForm";
import { ServicesGrid, SolutionCards, StepsGrid, WhyGrid } from "@/components/home/Sections";

const stageGroups: StageGroup[] = [
  { id: "solutions", label: "Solutions", items: solutions.map((s) => ({ title: s.name, text: s.text, href: "/solutions" })) },
  { id: "services", label: "Services", items: services.map((s) => ({ title: s.name, text: s.text, href: "/services" })) },
  { id: "delivery", label: "How we deliver", items: steps.map((s) => ({ title: s.title, text: s.text, href: "/how-we-deliver" })) },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap">
          <div className="hero__top">
            <div>
              <p className="pill-badge appear">{hero.badge}</p>
              <h1 id="hero-title" className="appear" style={{ animationDelay: "0.05s" }}>
                {hero.title} <span className="mk">{hero.accent}</span>
              </h1>
            </div>
            <div className="hero__side appear" style={{ animationDelay: "0.15s" }}>
              <p>{hero.body}</p>
              <div className="cta-row">
                <a href={hero.primary.href} className="btn btn--primary btn--lg" data-track="hero_discuss_project">
                  {hero.primary.label}
                </a>
                <a href={hero.secondary.href} className="btn btn--ghost btn--lg" data-track="hero_explore_capabilities">
                  {hero.secondary.label}
                </a>
              </div>
            </div>
          </div>
          <div className="appear" style={{ animationDelay: "0.25s" }}>
            <HeroStage groups={stageGroups} />
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="sec" aria-labelledby="systems-title">
        <div className="wrap">
          <FadeIn className="sh">
            <div>
              <h2 id="systems-title">Connects to the systems you already run.</h2>
              <p className="sh__sub">The platforms we connect to most often. Don&apos;t see yours? Ask us.</p>
            </div>
            <a href="#contact" className="btn btn--ghost">
              Ask about yours
            </a>
          </FadeIn>
          <FadeIn>
            <div className="cells cells--4">
              {systemGroups.map((g) => (
                <div key={g.name} className="cell cell--sys">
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
      <section className="sec" aria-labelledby="about-title">
        <div className="wrap">
          <p className="kicker">{about.label}</p>
          <FadeIn>
            <h2 id="about-title" className="statement">
              {about.statement}
            </h2>
          </FadeIn>
          <FadeIn>
            <dl className="cells cells--3 stats">
              {about.stats.map((s) => (
                <div key={s.label} className="cell">
                  <dt>
                    <span className="stats__num">{s.value}</span>
                    <span className="stats__label">{s.label}</span>
                  </dt>
                  <dd>{s.text}</dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>
      </section>

      {/* Solutions */}
      <section className="sec" id="solutions" aria-labelledby="solutions-title">
        <div className="wrap">
          <FadeIn className="sh">
            <div>
              <h2 id="solutions-title">
                Four places operations lose time. <span className="mk">Four ways we win it back.</span>
              </h2>
            </div>
            <Link href="/solutions" className="btn btn--ghost">
              All solutions
            </Link>
          </FadeIn>
          <FadeIn>
            <SolutionCards />
          </FadeIn>
        </div>
      </section>

      {/* Services */}
      <section className="sec" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <FadeIn className="sh">
            <div>
              <h2 id="services-title">
                Six services. <span className="mk">One engineering team.</span>
              </h2>
              <p className="sh__sub">From the first look at your data to software your team keeps, the same engineers carry the work through.</p>
            </div>
            <Link href="/services" className="btn btn--ghost">
              All services
            </Link>
          </FadeIn>
          <FadeIn>
            <ServicesGrid />
          </FadeIn>
        </div>
      </section>

      {/* Projects */}
      <section className="sec" id="work" aria-labelledby="work-title">
        <div className="wrap">
          <FadeIn className="sh">
            <div>
              <h2 id="work-title">
                The kind of work <span className="mk">we deliver.</span>
              </h2>
              <p className="sh__sub">Typical engagements, described plainly.</p>
            </div>
            <Link href="/projects" className="btn btn--ghost" data-track="projects_all">
              All projects
            </Link>
          </FadeIn>
          <FadeIn>
            <CaseReel items={projects} />
          </FadeIn>
        </div>
      </section>

      {/* Process */}
      <section className="sec" id="process" aria-labelledby="process-title">
        <div className="wrap">
          <FadeIn className="sh">
            <div>
              <h2 id="process-title">Five steps, measured from day one.</h2>
              <p className="sh__sub">{stepsNote}</p>
            </div>
            <Link href="/how-we-deliver" className="btn btn--ghost">
              How we deliver
            </Link>
          </FadeIn>
          <FadeIn>
            <StepsGrid />
          </FadeIn>
        </div>
      </section>

      {/* Why */}
      <section className="sec" aria-labelledby="why-title">
        <div className="wrap">
          <FadeIn className="sh">
            <div>
              <h2 id="why-title">
                Built to be measured, <span className="mk">used, and kept.</span>
              </h2>
            </div>
          </FadeIn>
          <FadeIn>
            <WhyGrid />
          </FadeIn>
        </div>
      </section>

      {/* Contact */}
      <section className="sec sec--cta" id="contact" aria-labelledby="cta-title">
        <div className="wrap">
          <div className="cta-card">
            <div className="cta-card__copy">
              <h2 id="cta-title">Engineers ready to start on your process.</h2>
              <p>Tell us about the process or system you want to improve. An engineer replies within two working days.</p>
              <a href={`mailto:${site.email}`} className="cta-card__mail" data-track="cta_email">
                {site.email}
              </a>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
