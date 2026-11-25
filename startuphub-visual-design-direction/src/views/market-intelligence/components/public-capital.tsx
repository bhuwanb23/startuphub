import { Fragment } from "react";
import { ArrowUpRight, Landmark } from "lucide-react";
import { Container, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { ffsFlow, schemes } from "@/views/market-intelligence/constants/data";

function Connector() {
  return (
    <svg
      viewBox="0 0 44 8"
      aria-hidden="true"
      className="mt-8 hidden h-2 w-11 shrink-0 self-start md:block"
    >
      <path d="M0 4h34" stroke="#3157E8" strokeWidth="1.4" strokeLinecap="round" className="link-flow" />
      <path
        d="M34 1.2 38 4l-4 2.8"
        fill="none"
        stroke="#3157E8"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PublicCapital() {
  return (
    <section className="border-t border-line bg-accent-mist py-24 md:py-32">
      <Container>
        <SectionHead
          align="left"
          eyebrow="Public capital"
          title={
            <>
              Ten thousand crore,{" "}
              <span className="text-accent">traced to the last rupee.</span>
            </>
          }
          lead="Government money is the least-reported and most measurable part of this market. These are the actual flows, not the announcements."
        />

        <Reveal delay={0.06}>
          <div className="mt-12 rounded-2xl border border-line bg-white p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-soft text-accent">
                  <Landmark className="h-4 w-4" strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="text-[14.5px] font-semibold text-ink">
                    Fund of Funds for Startups
                  </h3>
                  <p className="text-[11.5px] text-slate-400">
                    DPIIT corpus, deployed through SIDBI · October 2026
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-rise-tint px-2.5 py-1 text-[11px] font-semibold text-rise">
                2.2× leverage via AIFs
              </span>
            </div>

            <div className="mt-7 grid items-start gap-6 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
              {ffsFlow.map((node, i) => (
                <Fragment key={node.label}>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-300">
                      0{i + 1}
                    </span>
                    <div className="mt-2 text-[1.5rem] font-semibold leading-none tracking-[-0.03em] text-ink tabular-nums">
                      {node.value}
                    </div>
                    <div className="mt-2 text-[12.5px] font-medium text-slate-600">
                      {node.label}
                    </div>
                    <div className="mt-1 text-[11.5px] leading-snug text-slate-400">{node.sub}</div>
                  </div>
                  {i < ffsFlow.length - 1 && <Connector />}
                </Fragment>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {schemes.map((s, i) => (
            <Reveal key={s.id} delay={0.06 + i * 0.05} className="h-full">
              <div className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-26px_rgba(11,18,32,0.28)]">
                <h3 className="text-[14.5px] font-semibold text-ink">{s.name}</h3>

                <div className="mt-5 grid grid-cols-3 divide-x divide-line rounded-xl border border-line">
                  {s.figures.map((f) => (
                    <div key={f.label} className="px-3 py-3.5 text-center">
                      <span className="block text-[13.5px] font-semibold leading-none text-ink tabular-nums">
                        {f.value}
                      </span>
                      <span className="mt-1.5 block text-[10.5px] leading-tight text-slate-400">
                        {f.label}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-4 flex-1 text-[12.5px] leading-relaxed text-slate-500">{s.note}</p>

                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-4 inline-flex items-center gap-1 text-[11.5px] font-semibold text-slate-400 transition-colors group-hover:text-accent"
                >
                  Official scheme page
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-slate-400">
            Source: PIB, 9 November 2026 · DPIIT scheme dashboards
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
