import {
  ArrowRight,
  BadgeCheck,
  Cloud,
  FileText,
  GraduationCap,
  Lock,
  ShieldCheck,
  Sparkles,
  Unlock,
  Users,
  Wrench,
} from "lucide-react";
import Link from "next/link";

const categories = [
  { name: "Cloud credits", icon: Cloud, blurb: "Compute, storage and infra credits" },
  { name: "Lab & infra", icon: Wrench, blurb: "Lab time, equipment and facilities" },
  { name: "Grants & funding", icon: Unlock, blurb: "Non-dilutive grants and schemes" },
  { name: "Templates & tools", icon: FileText, blurb: "Playbooks, templates and tooling" },
  { name: "Talent", icon: Users, blurb: "Verified talent and collaborators" },
  { name: "Legal & IPR", icon: ShieldCheck, blurb: "Filings, counsel and compliance" },
  { name: "Learning", icon: GraduationCap, blurb: "Courses, mentors and programs" },
  { name: "Market access", icon: Sparkles, blurb: "Channels, pilots and partnerships" },
];

const pipeline = [
  { icon: Sparkles, title: "Curate", desc: "Resources are sourced from verified providers and partners." },
  { icon: ShieldCheck, title: "Verify", desc: "Eligibility, value and terms are checked before listing." },
  { icon: BadgeCheck, title: "List", desc: "Verified resources go live, tagged by stage." },
  { icon: Unlock, title: "Unlock", desc: "Resources unlock as your startup advances through stages." },
];

const unlocks = [
  { icon: Lock, title: "Stage-matched", desc: "Every resource is tagged to the stage it actually helps — no one-size-fits-all." },
  { icon: BadgeCheck, title: "Verified providers", desc: "Providers and terms are checked before a resource is listed." },
  { icon: Unlock, title: "Claim, not browse", desc: "Resources are claimable as you progress — real fuel, not a directory." },
];

export default function ResourceExplorer() {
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
              Resource hub
            </span>
            <h2 className="mt-3 text-[clamp(1.3rem,2.4vw,1.8rem)] font-semibold tracking-[-0.02em] text-ink">
              Verified resources are launching soon.
            </h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">
              We are curating our first verified catalog of credits, labs, grants and
              tools. Create a profile to unlock stage-matched resources as they go live.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:items-end">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(49,87,232,0.28)] transition-all hover:bg-accent-deep"
            >
              Unlock resources
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/lifecycle" className="text-[13px] font-semibold text-accent hover:text-accent-deep">
              See the lifecycle →
            </Link>
          </div>
        </div>
      </div>

      <div>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Resource categories
            </p>
            <h3 className="mt-1.5 text-[clamp(1.2rem,2vw,1.6rem)] font-semibold tracking-[-0.02em] text-ink">
              Explore by category
            </h3>
          </div>
          <p className="hidden max-w-xs text-right text-[13px] text-slate-400 sm:block">
            Listings unlock as each category&apos;s first verified cohort is approved.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <div
              key={c.name}
              className="group flex flex-col rounded-2xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_12px_28px_-16px_rgba(11,18,32,0.18)]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                <c.icon className="h-4.5 w-4.5" />
              </span>
              <h4 className="mt-4 text-[14.5px] font-semibold tracking-tight text-ink">
                {c.name}
              </h4>
              <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500">
                {c.blurb}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
          How a resource gets listed
        </p>
        <h3 className="mt-1.5 text-[clamp(1.2rem,2vw,1.6rem)] font-semibold tracking-[-0.02em] text-ink">
          Verification before visibility.
        </h3>
        <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-slate-500">
          We never list a resource from a marketing page alone. Every provider, value
          and term is checked before it goes live.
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
          Create a free account to unlock verified resources and claims as our
          first catalog goes live.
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
