import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Droplets,
  GraduationCap,
  HeartPulse,
  Landmark,
  Lock,
  Package,
  Rocket,
  ShieldCheck,
  Truck,
  Unlock,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui";
import { cn } from "@/lib/utils";

/* The directory is verification-first: we never fabricate startup profiles.
   Instead we showcase the sectors we cover, how verification works, and
   what unlocks after you join. Real listings appear here only once their
   founders have been verified. */
const sectors = [
  { name: "AgriTech", icon: Zap, blurb: "Crop intelligence, inputs and farm-to-market" },
  { name: "Climate & Energy", icon: Droplets, blurb: "Storage, grid and renewable operations" },
  { name: "HealthTech", icon: HeartPulse, blurb: "Records, diagnostics and care delivery" },
  { name: "FinTech", icon: Landmark, blurb: "Credit, payments and MSME rails" },
  { name: "Space & Deep Tech", icon: Rocket, blurb: "Ground segment, satellite and frontier" },
  { name: "Logistics", icon: Truck, blurb: "Routing, freight and supply chains" },
  { name: "EdTech", icon: GraduationCap, blurb: "Learning, assessment and skilling" },
  { name: "CleanTech", icon: Droplets, blurb: "Water, waste and industrial reuse" },
];

const pipeline = [
  { icon: Rocket, title: "Submit", desc: "Founders apply with traction, team and IP details." },
  { icon: ShieldCheck, title: "Verify", desc: "Identity, filings and metrics are checked by our team." },
  { icon: BadgeCheck, title: "List", desc: "Verified profiles go live across the ecosystem." },
  { icon: Unlock, title: "Unlock", desc: "Investors and partners unlock financials on joining." },
];

const unlocks = [
  { icon: Lock, title: "Verified identity & stage", desc: "Every listed startup carries a verified badge, real stage and sector — no anonymous claims." },
  { icon: Unlock, title: "Financials & data room", desc: "Revenue, rounds and documents unlock for signed-in investors and partners." },
  { icon: Building2, title: "Incubator & IP linkage", desc: "Each profile links to its incubator, filings and mentors — the full context, not a pitch." },
];

export default function StartupsDirectory() {
  return (
    <div className="space-y-12">
      {/* launch cohort banner */}
      <div className="relative overflow-hidden rounded-2xl border border-accent/20 bg-accent-mist p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="bg-nodegrid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_80%_at_100%_0%,black,transparent)]"
        />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              First cohort
            </span>
            <h2 className="mt-3 text-[clamp(1.3rem,2.4vw,1.8rem)] font-semibold tracking-[-0.02em] text-ink">
              Verified startup listings are launching soon.
            </h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">
              We are onboarding our first verified cohort. Apply now to be among the
              first startups featured across the ecosystem — investors, corporates and
              mentors are already waiting.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:items-end">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(49,87,232,0.28)] transition-all hover:bg-accent-deep"
            >
              Apply to get listed
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/explore/incubators" className="text-[13px] font-semibold text-accent hover:text-accent-deep">
              Browse incubators →
            </Link>
          </div>
        </div>
      </div>

      {/* sector exploration */}
      <div>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Sectors we cover
            </p>
            <h3 className="mt-1.5 text-[clamp(1.2rem,2vw,1.6rem)] font-semibold tracking-[-0.02em] text-ink">
              Explore by domain
            </h3>
          </div>
          <p className="hidden max-w-xs text-right text-[13px] text-slate-400 sm:block">
            Listings unlock as each sector&apos;s first verified cohort is approved.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sectors.map((s) => (
            <div
              key={s.name}
              className="group flex flex-col rounded-2xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_12px_28px_-16px_rgba(11,18,32,0.18)]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                <s.icon className="h-4.5 w-4.5" />
              </span>
              <h4 className="mt-4 text-[14.5px] font-semibold tracking-tight text-ink">
                {s.name}
              </h4>
              <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500">
                {s.blurb}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* verification pipeline */}
      <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
          How a startup gets listed
        </p>
        <h3 className="mt-1.5 text-[clamp(1.2rem,2vw,1.6rem)] font-semibold tracking-[-0.02em] text-ink">
          Verification before visibility.
        </h3>
        <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-slate-500">
          We never list a startup from a pitch deck alone. Every profile is checked
          against filings, metrics and identity before it goes live.
        </p>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pipeline.map((p, i) => (
            <div key={p.title} className="relative">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                  <p.icon className="h-4.5 w-4.5" />
                </span>
                <div>
                  <span className="font-mono text-[10px] font-bold text-slate-300">
                    0{i + 1}
                  </span>
                  <h4 className="text-[14px] font-semibold text-ink">{p.title}</h4>
                </div>
              </div>
              <p className="mt-2.5 text-[12.5px] leading-relaxed text-slate-500">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* unlock benefits */}
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
          What you get
        </p>
        <h3 className="mt-1.5 text-[clamp(1.2rem,2vw,1.6rem)] font-semibold tracking-[-0.02em] text-ink">
          Signal, not noise.
        </h3>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {unlocks.map((u) => (
            <div
              key={u.title}
              className="rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-16px_rgba(11,18,32,0.18)]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
                <u.icon className="h-4.5 w-4.5" />
              </span>
              <h4 className="mt-4 text-[14.5px] font-semibold tracking-tight text-ink">
                {u.title}
              </h4>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">
                {u.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* join prompt */}
      <div className="rounded-2xl border border-line bg-soft p-6 text-center sm:p-8">
        <h3 className="text-[clamp(1.2rem,2vw,1.6rem)] font-semibold tracking-[-0.02em] text-ink">
          Ready to explore the real directory?
        </h3>
        <p className="mx-auto mt-2 max-w-lg text-[14px] leading-relaxed text-slate-500">
          Create a free account to unlock verified profiles, financials and
          introductions as our first cohort goes live.
        </p>
        <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/register"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(49,87,232,0.28)] transition-all hover:bg-accent-deep"
          >
            Create free account
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/explore/incubators"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition-all hover:border-slate-300 hover:bg-slate-50"
          >
            Browse incubators
          </Link>
        </div>
      </div>
    </div>
  );
}
