import Link from "next/link";
import PageHero from "@/components/page-hero";
import CTA from "@/components/cta";
import { Snapshot } from "@/views/market-intelligence/components/snapshot";
import SeriesChart from "@/views/market-intelligence/components/series-chart";
import { Capital } from "@/views/market-intelligence/components/capital";
import { Geography } from "@/views/market-intelligence/components/geography";
import { Patents } from "@/views/market-intelligence/components/patents";
import { PublicCapital } from "@/views/market-intelligence/components/public-capital";
import { Sources } from "@/views/market-intelligence/components/sources";
import { compiledOn } from "@/views/market-intelligence/constants/data";

const feed = ["PIB", "DPIIT", "WIPO", "CGPDTM", "Tracxn", "Inc42"];

export function MarketIntelligenceView() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Intelligence" },
          { label: "Market Intelligence" },
        ]}
        eyebrow="Market Intelligence"
        title={
          <>
            The Indian market,{" "}
            <span className="text-accent">in numbers that hold up.</span>
          </>
        }
        lead="Official registries, patent offices and four funding trackers — read together, dated, and linked line by line. The intelligence institutions pay for, opened to founders."
      >
        <div className="flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-[11.5px] font-medium text-slate-600">
              <span className="ping-dot h-1.5 w-1.5 rounded-full bg-rise text-rise" />
              Compiled {compiledOn}
            </span>
            {feed.map((f) => (
              <span
                key={f}
                className="rounded-full border border-line bg-white px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-slate-400"
              >
                {f}
              </span>
            ))}
          </div>
          <p className="text-[11.5px] text-slate-400">
            Eight sources, zero modelled estimates.{" "}
            <Link
              href="#sources"
              className="font-semibold text-accent transition-colors hover:text-accent-deep"
            >
              Read the methodology
            </Link>
          </p>
        </div>
      </PageHero>

      <Snapshot />
      <SeriesChart />
      <Capital />
      <Geography />
      <Patents />
      <PublicCapital />
      <Sources />

      <CTA
        title="Want this cut to your sector?"
        lead="Members get the same sourced data filtered to their stage, sector and region — plus the workbook behind every chart on this page."
        primary={{ label: "Unlock the full dataset", href: "/register" }}
        secondary={{ label: "Ecosystem insights", href: "/intelligence/insights" }}
        note="Every figure cited. No estimates, no projections."
      />
    </>
  );
}
