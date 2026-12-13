import type { Metadata } from "next";
import { PageHero } from "@/components/Primitives";
import { SolutionCards } from "@/components/home/Sections";
import { CtaBand } from "@/components/home/Sections";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Four places operations lose time, and four ways Razion Labs wins it back.",
  alternates: { canonical: "/solutions" },
};

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ href: "/solutions", label: "Solutions" }]} title="Four places operations lose time." accent="Four ways we win it back." lede="Operations optimization, customer service, enterprise search and forecasting, each shown with an example of the result." />
      <section className="section" aria-label="Solutions">
        <div className="wrap">
          <SolutionCards />
        </div>
      </section>
      <CtaBand title="Which of these sounds like your team?" track="solutions_discuss_project" />
    </>
  );
}
