import type { Metadata } from "next";
import { PageHero } from "@/components/Primitives";
import Link from "next/link";
import { projects } from "@/content/home";
import { CaseReel } from "@/components/home/CaseReel";
import { CtaBand } from "@/components/home/Sections";

export const metadata: Metadata = {
  title: "Projects",
  description: "The kind of work Razion Labs delivers: typical engagements described plainly.",
  alternates: { canonical: "/projects" },
};

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ href: "/projects", label: "Projects" }]} title="The kind of work" accent="we deliver." lede="Typical engagements, described plainly. Client-approved case studies are on their own page." />
      <section className="section" aria-label="Projects">
        <div className="wrap">
          <CaseReel items={projects} />
          <p className="page-more"><Link href="/case-studies" className="btn btn--ghost" data-track="projects_case_studies">See case studies</Link></p>
        </div>
      </section>
      <CtaBand title="Have a similar process?" track="projects_discuss_project" />
    </>
  );
}
