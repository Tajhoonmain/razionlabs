import type { Metadata } from "next";
import { PageHero } from "@/components/Primitives";
import { ServicesGrid } from "@/components/home/Sections";
import { CtaBand } from "@/components/home/Sections";

export const metadata: Metadata = {
  title: "Services",
  description: "Six services, one engineering team: AI engineering, agents, process mining, automation, data engineering and custom software.",
  alternates: { canonical: "/services" },
};

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ href: "/services", label: "Services" }]} title="Six services." accent="One engineering team." lede="From the first look at your data to software your team keeps, the same engineers carry the work through." />
      <section className="section" aria-label="Services">
        <div className="wrap">
          <ServicesGrid />
        </div>
      </section>
      <CtaBand title="Which service fits your process?" track="services_discuss_project" />
    </>
  );
}
