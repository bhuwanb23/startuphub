import {
  ArrowRight,
  BadgeCheck,
  Building2,
  GraduationCap,
  Lock,
  ShieldCheck,
  Sparkles,
  Unlock,
  Users,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const programs = [
  { name: "Idea & pre-incubation", icon: Sparkles, blurb: "Validation, problem-solution fit" },
  { name: "Incubation", icon: Building2, blurb: "0 to 1, mentorship and workspace" },
  { name: "Acceleration", icon: ArrowRight, blurb: "Growth, GTM and fundraising" },
  { name: "Sector-focused", icon: BadgeCheck, blurb: "Agri, health, climate, deep tech" },
  { name: "University-linked", icon: GraduationCap, blurb: "Research transfer and spin-outs" },
  { name: "Corporate-backed", icon: Building2, blurb: "Pilots, procurement and scale" },
  { name: "Government missions", icon: ShieldCheck, blurb: "Grants, schemes and policy" },
  { name: "Virtual / remote", icon: Users, blurb: "Distributed cohorts and online" },
];

const pipeline = [
  { icon: Building2, title: "Apply", desc: "Incubators apply with program, mentor depth and facilities." },
  { icon: ShieldCheck, title: "Verify", desc: "Program data, outcomes and identity are checked." },
  { icon: BadgeCheck, title: "List", desc: "Verified programs go live with real program data." },
  { icon: Unlock, title: "Match", desc: "Founders apply to several programs with one profile." },
];

const unlocks = [
  { icon: Lock, title: "Real program data", desc: "Cohort size, duration, equity and mentor depth — verified, not marketed." },
  { icon: GraduationCap, title: "Mentor & facility depth", desc: "Who actually mentors and what facilities exist, listed plainly." },
  { icon: Building2, title: "Stage-matched applications", desc: "Founders apply to several programs with one profile — on their terms." },
];

export default function IncubatorsDirectory() {
  return (
    <div className="space-y-12">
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
              Verified incubator listings are launching soon.
            </h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">
              We are onboarding our first verified cohort of incubators and
              accelerators. Apply now to get discovered by stage-matched founders.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:items-end">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(49,87,232,0.28)] transition-all hover:bg-accent-deep"
            >
              Apply as an incubator
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/explore/startups" className="text-[13px] font-semibold text-accent hover:text-accent-deep">
              Browse startups →
            </Link>
          </div>
        </div>
      </div>

      <div>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Program types
            </p>
            <h3 className="mt-1.5 text-[clamp(1.2rem,2vw,1.6rem)] font-semibold tracking-[-0.02em] text-ink">
              Explore by program
            </h3>
          </div>
          <p className="hidden max-w-xs text-right text-[13px] text-slate-400 sm:block">
            Listings unlock as each program type&apos;s first verified cohort is approved.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p) => (
            <div
              key={p.name}
              className="group flex flex-col rounded-2xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_12px_28px_-16px_rgba(11,18,32,0.18)]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                <p.icon className="h-4.5 w-4.5" />
              </span>
              <h4 className="mt-4 text-[14.5px] font-semibold tracking-tight text-ink">
                {p.name}
              </h4>
              <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500">
                {p.blurb}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
          How an incubator gets listed
        </p>
        <h3 className="mt-1.5 text-[clamp(1.2rem,2vw,1.6rem)] font-semibold tracking-[-0.02em] text-ink">
          Verification before visibility.
        </h3>
        <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-slate-500">
          We never list an incubator from a brochure alone. Every program, mentor
          depth and facility is checked before it goes live.
        </p>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pipeline.map((p, i) => (
            <div key={p.title}>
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

      <div className="rounded-2xl border border-line bg-soft p-6 text-center sm:p-8">
        <h3 className="text-[clamp(1.2rem,2vw,1.6rem)] font-semibold tracking-[-0.02em] text-ink">
          Ready to explore the real directory?
        </h3>
        <p className="mx-auto mt-2 max-w-lg text-[14px] leading-relaxed text-slate-500">
          Create a free account to unlock verified incubators, programs and
          applications as our first cohort goes live.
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
            href="/explore/startups"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition-all hover:border-slate-300 hover:bg-slate-50"
          >
            Browse startups
          </Link>
        </div>
      </div>
    </div>
  );
}
