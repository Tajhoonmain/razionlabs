import type { Metadata } from "next";
import { PageHero } from "@/components/Primitives";
import { StepsGrid, WhyGrid } from "@/components/home/Sections";
import { CtaBand } from "@/components/home/Sections";

export const metadata: Metadata = {
  title: "How we deliver",
  description: "Five steps, measured from day one: discover, design, build, deploy and improve.",
  alternates: { canonical: "/how-we-deliver" },
};

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ href: "/how-we-deliver", label: "How we deliver" }]} title="Five steps," accent="measured from day one." lede="Governance, security and integration are part of every step, not added at the end." />
      <section className="section" aria-label="How we deliver">
        <div className="wrap">
          <StepsGrid />
          <h2 className="page-sub">Built to be measured, <span className="mk">used, and kept.</span></h2>
          <WhyGrid />
        </div>
      </section>
      <CtaBand title="Ready to start with step one?" track="process_discuss_project" />
    </>
  );
}
