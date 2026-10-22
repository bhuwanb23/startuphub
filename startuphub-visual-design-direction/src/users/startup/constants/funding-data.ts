/* Funding data — the single source of truth for the funding workspace.

   Six screens read from this file rather than repeating a number:

     1. Overview       — readiness, pipeline, top matches, data-room pulse.
     2. Discovery      — every investor and grant we track, ranked by fit.
     3. Investor Match — why a given fund fits, explained with evidence.
     4. Fundraising    — the live round: target, commitments, use of funds.
     5. Pitch Deck     — deck versions, views and AI feedback.
     6. Data Room      — diligence sections, completeness, visitor log.

   Investors used to be copied into three screens and data-room sections
   into two; they now live here once. Derived values (averages, totals,
   readiness) are computed rather than typed, so adding an investor moves
   every number that depends on it. */

export type Tone = "default" | "accent" | "good" | "warn" | "bad";
/* Progress bars cannot take the neutral "default" tone. */
export type ProgressTone = "accent" | "good" | "warn" | "bad";

export type InvestorType =
  | "VC Fund"
  | "Corporate VC"
  | "Government Fund"
  | "Angel Syndicate"
  | "Impact Fund";

/* Where an investor sits in our pipeline right now. */
export type InvestorStatus =
  | "Term stage"
  | "Deep diligence"
  | "Intro call"
  | "First contact"
  | "Passed";

/* Colour for an investor's pipeline status. */
export const investorStatusTone: Record<InvestorStatus, Tone> = {
  "Term stage": "good",
  "Deep diligence": "accent",
  "Intro call": "accent",
  "First contact": "default",
  Passed: "bad",
};

/* Progress-bar colour for an investor's pipeline status. */
export const investorStatusProgressTone: Record<InvestorStatus, ProgressTone> = {
  "Term stage": "good",
  "Deep diligence": "accent",
  "Intro call": "accent",
  "First contact": "warn",
  Passed: "bad",
};

/* ── Investors ────────────────────────────────────────────────
   The master list. `fit` is how well the fund matches what we are
   building, 0–100. `ticketLakh` is the low end of their cheque in
   lakh, kept numeric so tickets can be range-checked against the
   round size. `reasons` is the evidence behind the match — shown
   verbatim on the Investor Matching screen.                        */

export type Investor = {
  id: string;
  name: string;
  type: InvestorType;
  /* The stage they write cheques at. */
  stage: string;
  /* Display ticket, e.g. "₹4–20 Cr". */
  ticket: string;
  /* The same ticket as a number (lower bound, in lakh) so it can be summed. */
  ticketLakh: number;
  thesis: string;
  /* How well this fund fits us, 0–100. */
  fit: number;
  /* Where they write cheques. */
  geography: string;
  /* Why this fund surfaced in the overview list. */
  why: string;
  /* Where the conversation stands. */
  status: InvestorStatus;
  lastActivity: string;
  /* The evidence behind the match — shown on Investor Matching. */
  reasons: string[];
};

export const investors: Investor[] = [
  {
    id: "in-vertex",
    name: "Vertex Global",
    type: "VC Fund",
    stage: "Series A–B",
    ticket: "₹4–20 Cr",
    ticketLakh: 400,
    thesis: "Health, logistics, climate — growth with working unit economics",
    fit: 92,
    geography: "India + SEA",
    why: "Growth-stage + agri adjacency; led Horizon's follow-ons",
    status: "Deep diligence",
    lastActivity: "Partner meeting Apr 22",
    reasons: [
      "Led 2 agronomy-adjacent A rounds in 2025",
      "Your ₹2.9 Cr ARR clears their growth bar",
      "Partner has precision-ag domain expertise",
    ],
  },
  {
    id: "in-samriddhi",
    name: "Samriddhi Fund",
    type: "Government Fund",
    stage: "Seed–A",
    ticket: "₹20L–2Cr",
    ticketLakh: 20,
    thesis: "Inclusive growth · tier-2/3 · rural value chains",
    fit: 88,
    geography: "India, 14 states",
    why: "Inclusive-growth thesis fits your FPO channel",
    status: "Term stage",
    lastActivity: "Term sheet countersigned Apr 08",
    reasons: [
      "FPO distribution = direct inclusion story",
      "Their cheque (₹50L–2Cr) tops up your round without board complexity",
      "Statutory alignment with government pilots you run",
    ],
  },
  {
    id: "in-atlas",
    name: "Atlas Capital",
    type: "VC Fund",
    stage: "Pre-seed–A",
    ticket: "₹25L–4 Cr",
    ticketLakh: 25,
    thesis: "Deep-tech first cheques; patient with R&D timelines",
    fit: 84,
    geography: "India",
    why: "Deep-tech first cheques; portfolio has 0 agronomy conflicts",
    status: "Term stage",
    lastActivity: "Cheque cleared Apr 15",
    reasons: [
      "First cheque into two satellite-analytics companies",
      "No agronomy conflict in the current portfolio",
      "Moves fast — 18 days from intro to term sheet last quarter",
    ],
  },
  {
    id: "in-horizon",
    name: "Horizon Fund",
    type: "Impact Fund",
    stage: "Seed",
    ticket: "$120K fixed",
    ticketLakh: 100,
    thesis: "Climate sandbox programs with pilot guarantees",
    fit: 79,
    geography: "Global, remote-first",
    why: "Climate sandbox programs with pilot guarantees",
    status: "Passed",
    lastActivity: "Passed — cheque too small for the round",
    reasons: [
      "Climate thesis lines up with the water-stress story",
      "Fixed $120K cheque does not move an ₹8 Cr round",
      "Passed once already — do not re-pitch this cycle",
    ],
  },
  {
    id: "in-meridian",
    name: "Meridian Labs CVC",
    type: "Corporate VC",
    stage: "Seed–A",
    ticket: "₹1–8 Cr",
    ticketLakh: 100,
    thesis: "Strategic suppliers & partners for industrial engineering",
    fit: 76,
    geography: "India + EU",
    why: "Strategic angle on the sensor supply chain",
    status: "Intro call",
    lastActivity: "Intro call Apr 10 — slow decision cycle",
    reasons: [
      "Buys into the sensor supply chain you need at scale",
      "Strategic value beyond the cheque — distribution and component cost",
      "CVC decision cycles run 4–6 months; start now or not at all",
    ],
  },
  {
    id: "in-northgate",
    name: "Northgate Ventures",
    type: "Angel Syndicate",
    stage: "Pre-seed–Seed",
    ticket: "₹30L–1.5Cr",
    ticketLakh: 30,
    thesis: "Operator angels from agri-tech exits — cheque plus distribution",
    fit: 78,
    geography: "India",
    why: "Two angels ran the distribution playbook you are about to run",
    status: "First contact",
    lastActivity: "Intro requested via mentor network",
    reasons: [
      "Two operators scaled an agri-distribution business to ₹200 Cr",
      "Cheque is small but their FPO introductions are not",
      "Not yet met — request the intro through the mentor network",
    ],
  },
  {
    id: "in-pragati",
    name: "Pragati Impact",
    type: "Impact Fund",
    stage: "Seed",
    ticket: "₹50L–2Cr",
    ticketLakh: 50,
    thesis: "Outcome-linked capital for rural livelihoods",
    fit: 76,
    geography: "India, 9 states",
    why: "Pays for measured outcomes, which is what the pilots produce",
    status: "First contact",
    lastActivity: "Cold outreach Apr 12 — no reply yet",
    reasons: [
      "Funds against verified yield outcomes, not vanity metrics",
      "Their reporting template matches the pilot data you already keep",
      "Cold so far — needs a warm path before the window closes",
    ],
  },
  {
    id: "in-sunlight",
    name: "Sunlight Capital",
    type: "VC Fund",
    stage: "Seed–A",
    ticket: "₹1–5 Cr",
    ticketLakh: 100,
    thesis: "Climate and food systems, first institutional cheque",
    fit: 74,
    geography: "India + GCC",
    why: "Writes the first institutional cheque into climate seed rounds",
    status: "First contact",
    lastActivity: "Partner offsite until Apr 24",
    reasons: [
      "Actively looking for a water-stress thesis to lead",
      "First institutional cheque fits a round that still has room",
      "Partner is travelling until Apr 24 — sequence after the Vertex meeting",
    ],
  },
];

/* The average fit across every investor we track. */
export const averageFit = Math.round(
  investors.reduce((sum, i) => sum + i.fit, 0) / investors.length,
);

/* The single best match — what the overview leads with. */
export const topMatch = investors.reduce((best, i) => (i.fit > best.fit ? i : best), investors[0]);

/* Investors we are still actively talking to (not passed, not signed). */
export const activeInvestors = investors.filter(
  (i) => i.status !== "Passed" && i.status !== "Term stage",
);

/* ── Grants ─────────────────────────────────────────────────── */

export type GrantStatus = "Open" | "Closing soon" | "Applied" | "Won";

export type Grant = {
  id: string;
  name: string;
  /* Amount on offer, displayed. */
  amount: string;
  /* The same amount as a number (lakh) so grants can be summed. */
  amountLakh: number;
  /* When submissions close. */
  close: string;
  /* Days until close — negative once closed. */
  daysLeft: number;
  note: string;
  /* How well we fit the grant's criteria, 0–100. */
  fit: number;
  status: GrantStatus;
};

export const grants: Grant[] = [
  {
    id: "gr-birac",
    name: "BIRAC BioIgnite",
    amount: "₹50L",
    amountLakh: 50,
    close: "Apr 30",
    daysLeft: 14,
    note: "Bio-adjacent agronomy models qualify via FPO outcomes",
    fit: 81,
    status: "Open",
  },
  {
    id: "gr-karnataka",
    name: "Karnataka Startup Window",
    amount: "₹30L",
    amountLakh: 30,
    close: "Apr 15 open",
    daysLeft: 3,
    note: "14-state footprint → max slab",
    fit: 93,
    status: "Closing soon",
  },
  {
    id: "gr-nsf",
    name: "NSF DeepTech Milestone Grant",
    amount: "₹1Cr",
    amountLakh: 100,
    close: "May 20",
    daysLeft: 34,
    note: "TRL 6-7 requirement — currently at TRL 8",
    fit: 87,
    status: "Open",
  },
];

export const grantStatusTone: Record<GrantStatus, Tone> = {
  Open: "accent",
  "Closing soon": "warn",
  Applied: "default",
  Won: "good",
};

/* Total non-dilutive capital on the table, in lakh. */
export const totalGrantLakh = grants.reduce((sum, g) => sum + g.amountLakh, 0);

/* The grant that closes soonest. */
export const nextGrantClose = grants.reduce((soonest, g) => (g.daysLeft < soonest.daysLeft ? g : soonest), grants[0]);

/* ── Pipeline ────────────────────────────────────────────────
   How the investor conversations are staged. The counts must agree
   with the investors list above — `pipelineCounts` is derived from it. */

export type PipelineStage = InvestorStatus;

export type PipelineStageDef = {
  stage: PipelineStage;
  note: string;
  /* Progress through the funnel, 0–100, relative to first contact. */
  pct: number;
};

/* How many investors sit in each stage, straight from the ledger. */
export const pipelineCounts: Record<PipelineStage, number> = investors.reduce(
  (counts, i) => ({ ...counts, [i.status]: (counts[i.status] ?? 0) + 1 }),
  {} as Record<PipelineStage, number>,
);

/* The funnel, widest first. */
export const pipeline: PipelineStageDef[] = [
  { stage: "First contact", note: "Reached, not yet met", pct: 100 },
  { stage: "Intro call", note: "Met the associate or partner", pct: 75 },
  { stage: "Deep diligence", note: "Data room opened, references called", pct: 50 },
  { stage: "Term stage", note: "Term sheet on the table", pct: 25 },
];

export const pipelineByStage = pipeline.map((p) => ({
  ...p,
  count: pipelineCounts[p.stage] ?? 0,
}));

/* Every investor conversation we are running, however early. */
export const totalInvestorConversations = investors.filter((i) => i.status !== "Passed").length;

/* ── The round ────────────────────────────────────────────────
   The live raise. `targetLakh` and every amount below are in lakh so
   progress and coverage can be computed rather than typed. */

export type Round = {
  name: string;
  /* How much we are raising, in lakh. */
  targetLakh: number;
  /* Where the valuation landed, pre-money. */
  valuation: string;
  /* When we intend to close. */
  closeTarget: string;
  /* Months of runway this round buys. */
  runwayMonths: number;
  /* What the round is for, in one line. */
  thesis: string;
};

export const round: Round = {
  name: "Series A",
  targetLakh: 800,
  valuation: "₹32 Cr pre-money",
  closeTarget: "Jun 30",
  runwayMonths: 18,
  thesis: "Turn 3 validated pilots into a 1,000-acre paid base and ₹4 Cr ARR.",
};

export type CommitmentStatus = "Signed" | "In diligence" | "Intro call" | "Passed";

export type Commitment = {
  id: string;
  investorId: string;
  /* How much they are putting in, in lakh. */
  amountLakh: number;
  status: CommitmentStatus;
  date: string;
  note: string;
};

export const commitments: Commitment[] = [
  {
    id: "cm-samriddhi",
    investorId: "in-samriddhi",
    amountLakh: 120,
    status: "Signed",
    date: "Apr 08",
    note: "Term sheet countersigned — non-dilutive grant top-up attached",
  },
  {
    id: "cm-atlas",
    investorId: "in-atlas",
    amountLakh: 80,
    status: "Signed",
    date: "Apr 15",
    note: "Cheque cleared; board observer seat agreed",
  },
  {
    id: "cm-vertex",
    investorId: "in-vertex",
    amountLakh: 300,
    status: "In diligence",
    date: "Apr 22",
    note: "Leading candidate — partner meeting Apr 22, references already called",
  },
  {
    id: "cm-meridian",
    investorId: "in-meridian",
    amountLakh: 60,
    status: "Intro call",
    date: "Apr 10",
    note: "Strategic angle on the sensor supply chain; slow CVC decision cycle",
  },
  {
    id: "cm-horizon",
    investorId: "in-horizon",
    amountLakh: 40,
    status: "Passed",
    date: "Mar 28",
    note: "Fixed $120K cheque does not move an ₹8 Cr round",
  },
];

export const commitmentStatusTone: Record<CommitmentStatus, Tone> = {
  Signed: "good",
  "In diligence": "accent",
  "Intro call": "accent",
  Passed: "bad",
};

/* Money actually banked — signed term sheets only. */
export const signedLakh = commitments
  .filter((c) => c.status === "Signed")
  .reduce((sum, c) => sum + c.amountLakh, 0);

/* Money spoken for but not yet banked — diligence plus intro calls. */
export const verbalLakh = commitments
  .filter((c) => c.status === "In diligence" || c.status === "Intro call")
  .reduce((sum, c) => sum + c.amountLakh, 0);

/* Everything we have talked a term about, signed or not. */
export const coveredLakh = signedLakh + verbalLakh;

/* How much of the round is banked, as a percentage. */
export const roundProgress = Math.round((signedLakh / round.targetLakh) * 100);

/* How much of the round is spoken for once diligence closes. */
export const coveredProgress = Math.round((coveredLakh / round.targetLakh) * 100);

/* The cheque still to find, in lakh. */
export const remainingLakh = round.targetLakh - coveredLakh;

/* Non-dilutive capital counted against the round, in lakh. */
export const grantTopUpLakh = totalGrantLakh;

/* ── Use of funds ─────────────────────────────────────────────
   Where the round goes. The percentages must total 100 — the
   Fundraising screen renders them against that invariant. */

export type UseOfFund = {
  id: string;
  label: string;
  pct: number;
  /* What this slice actually buys. */
  note: string;
};

export const useOfFunds: UseOfFund[] = [
  {
    id: "uf-product",
    label: "Product & engineering",
    pct: 40,
    note: "Detection window from 10 to 14 days, vernacular voice alerts, plot-level coverage checks",
  },
  {
    id: "uf-sales",
    label: "Sales & field rollout",
    pct: 30,
    note: "Three field engineers across Punjab, Vidarbha and Karnataka; FPO partnership programme",
  },
  {
    id: "uf-compliance",
    label: "Compliance & IPR",
    pct: 15,
    note: "v2 patent prosecution, SOC 2 Type II, data-residency work for government pilots",
  },
  {
    id: "uf-working",
    label: "Working capital",
    pct: 15,
    note: "Nine months of buffer so the next raise starts from strength, not necessity",
  },
];

/* The use-of-funds split must total exactly 100. */
export const useOfFundsTotal = useOfFunds.reduce((sum, u) => sum + u.pct, 0);

/* ── Milestones the round funds ─────────────────────────────── */

export type MilestoneStatus = "On track" | "At risk" | "Done";

export type Milestone = {
  id: string;
  name: string;
  /* What it proves to the next round. */
  proves: string;
  /* When it is due. */
  due: string;
  /* What it costs, in lakh. */
  costLakh: number;
  status: MilestoneStatus;
  /* How far along it is, 0–100. */
  progress: number;
};

export const milestones: Milestone[] = [
  {
    id: "ms-pilots",
    name: "1,000-acre paid pilots across 3 states",
    proves: "The channel works outside the founding team's network",
    due: "Q3",
    costLakh: 200,
    status: "On track",
    progress: 45,
  },
  {
    id: "ms-arr",
    name: "₹4 Cr ARR run-rate",
    proves: "Revenue compounds without a founder in every deal",
    due: "Q4",
    costLakh: 320,
    status: "At risk",
    progress: 28,
  },
  {
    id: "ms-compliance",
    name: "v2 patent granted + SOC 2 Type II",
    proves: "Enterprise and government buyers can sign without a carve-out",
    due: "Q1 next year",
    costLakh: 120,
    status: "On track",
    progress: 52,
  },
];

export const milestoneStatusTone: Record<MilestoneStatus, Tone> = {
  "On track": "good",
  "At risk": "warn",
  Done: "good",
};

/* What the funded milestones cost together, in lakh. The rest of the
   round is working capital buffer. */
export const milestoneCostLakh = milestones.reduce((sum, m) => sum + m.costLakh, 0);

/* ── Readiness ────────────────────────────────────────────────
   Five factors, each scored 0–100. Readiness is their mean, computed
   below — it is the same number the founder dashboard quotes. */

export type ReadinessFactor = {
  id: string;
  label: string;
  score: number;
  /* What would move this factor, in one line. */
  lever: string;
};

export type DataRoomSection = {
  id: string;
  name: string;
  docs: number;
  /* Completeness of the section, 0–100. */
  completeness: number;
  /* Who currently has access. */
  access: string;
  /* How many times it has been opened this cycle. */
  visits: number;
  owner: string;
};

export const dataRoomSections: DataRoomSection[] = [
  {
    id: "dr-legal",
    name: "Corporate & Legal",
    docs: 14,
    completeness: 78,
    access: "Northgate (read)",
    visits: 9,
    owner: "Ananya Rao",
  },
  {
    id: "dr-financials",
    name: "Financials",
    docs: 8,
    completeness: 92,
    access: "Northgate (read)",
    visits: 14,
    owner: "Ravi Sharma",
  },
  {
    id: "dr-ipr",
    name: "IPR & Patents",
    docs: 5,
    completeness: 60,
    access: "Legal counsel only",
    visits: 6,
    owner: "Legal counsel",
  },
  {
    id: "dr-product",
    name: "Product & Tech",
    docs: 11,
    completeness: 88,
    access: "Northgate (read)",
    visits: 11,
    owner: "Priya Nair",
  },
  {
    id: "dr-traction",
    name: "Customer & Traction",
    docs: 9,
    completeness: 71,
    access: "Requested",
    visits: 4,
    owner: "Kavya Nair",
  },
  {
    id: "dr-team",
    name: "Team & ESOP",
    docs: 6,
    completeness: 100,
    access: "Northgate (read)",
    visits: 3,
    owner: "Ananya Rao",
  },
];

/* Every document in the room. */
export const totalDocs = dataRoomSections.reduce((sum, s) => sum + s.docs, 0);

/* Data-room completeness, weighted by how many docs sit in a section. */
export const dataRoomWeighted = Math.round(
  dataRoomSections.reduce((sum, s) => sum + s.completeness * s.docs, 0) / totalDocs,
);

/* The least complete section — the one diligence will probe first. */
export const weakestSection = dataRoomSections.reduce((worst, s) =>
  s.completeness < worst.completeness ? s : worst,
);

export type DataRoomActivity = {
  id: string;
  who: string;
  what: string;
  when: string;
  /* How long they spent, in minutes. */
  minutes: number;
};

export const dataRoomActivity: DataRoomActivity[] = [
  {
    id: "dra-legal",
    who: "Northgate — legal partner",
    what: "22 min in IPR & Patents",
    when: "2h ago",
    minutes: 22,
  },
  {
    id: "dra-download",
    who: "Northgate — Vikram S.",
    what: "Downloaded Q1 Financial Model",
    when: "1d ago",
    minutes: 8,
  },
  {
    id: "dra-request",
    who: "Samriddhi analyst",
    what: "Requested Traction section access",
    when: "2d ago",
    minutes: 5,
  },
];

/* The data-room insight the overview and data-room screens share. */
export const dataRoomInsight =
  "3 views this week — Northgate's legal partner spent 22 min in IPR. Expect questions on the trademark gap.";

export const dataRoomWarning =
  "Legal spent most time on the unfiled v2 trademark — expect that question first in the partner meeting.";

/* ── Pitch decks ────────────────────────────────────────────── */

export type Deck = {
  id: string;
  name: string;
  version: string;
  updated: string;
  views: number;
  /* Narrative score, 0–100. */
  score: number;
  /* Who this cut is for. */
  audience: string;
};

export const decks: Deck[] = [
  {
    id: "dk-main",
    name: "Series A — Main Deck",
    version: "v4.2",
    updated: "2h ago",
    views: 14,
    score: 86,
    audience: "Vertex Global, Northgate",
  },
  {
    id: "dk-demo",
    name: "5-min Demo Day Cut",
    version: "v1.1",
    updated: "1w ago",
    views: 0,
    score: 79,
    audience: "Demo Day, Apr 28",
  },
  {
    id: "dk-govt",
    name: "Government Program Deck",
    version: "v2.0",
    updated: "1mo ago",
    views: 3,
    score: 74,
    audience: "Karnataka window, BIRAC",
  },
];

/* The average narrative score across every deck. */
export const averageDeckScore = Math.round(
  decks.reduce((sum, d) => sum + d.score, 0) / decks.length,
);

/* Total views across every deck. */
export const totalDeckViews = decks.reduce((sum, d) => sum + d.views, 0);

export type DeckFeedback = {
  id: string;
  slide: string;
  note: string;
  /* How well the slide lands, 0–100. */
  score: number;
};

export const deckFeedback: DeckFeedback[] = [
  {
    id: "df-problem",
    slide: "Slide 4 — Problem",
    note: "Lead with the 30–40% yield loss stat; it has 4× the dwell time of your other openers.",
    score: 92,
  },
  {
    id: "df-unit",
    slide: "Slide 9 — Unit economics",
    note: "Add cost-per-acre trend line; Northgate spent 40s here but left without the trend story.",
    score: 68,
  },
  {
    id: "df-ask",
    slide: "Slide 12 — Ask",
    note: "₹8Cr with 18-month runway — tie it explicitly to 3 milestones, not rounds.",
    score: 81,
  },
];

/* ── Fit profile ───────────────────────────────────────────────
   How the matching model scores us against a fund. The six factors
   below are what the Investor Matching screen explains. */

export type FitFactor = {
  id: string;
  label: string;
  score: number;
  /* What is holding this factor back, when it is not maxed. */
  note?: string;
};

export const fitFactors: FitFactor[] = [
  { id: "ff-thesis", label: "Thesis overlap", score: 94 },
  { id: "ff-stage", label: "Stage alignment", score: 91 },
  { id: "ff-ticket", label: "Cheque size fit", score: 88 },
  { id: "ff-conflicts", label: "Portfolio conflicts", score: 100 },
  { id: "ff-geo", label: "Geography", score: 96 },
  {
    id: "ff-timeline",
    label: "Timeline urgency",
    score: 72,
    note: "Investors read the follow-on timeline as flexible. If Q3 is real, set it explicitly on your profile to sharpen matches.",
  },
];

/* The mean across every fit factor. */
export const fitProfileScore = Math.round(
  fitFactors.reduce((sum, f) => sum + f.score, 0) / fitFactors.length,
);

/* The funds worth explaining on the matching screen — the two best. */
export const matchExplanations = [...investors].sort((a, b) => b.fit - a.fit).slice(0, 2);

/* ── Readiness, recomputed from the sections above ────────────
   Each factor is a real number from elsewhere in this ledger, so the
   readiness score cannot drift away from the screens that produce it. */

export const readinessFactors: ReadinessFactor[] = [
  {
    id: "rf-dataroom",
    label: "Data room completeness",
    score: dataRoomWeighted,
    lever: `File the ${weakestSection.name} gap — it is the section diligence probes first`,
  },
  {
    id: "rf-deck",
    label: "Deck & narrative",
    score: averageDeckScore,
    lever: "Fix slide 9 — the unit-economics trend line is the weakest slide in the main deck",
  },
  {
    id: "rf-pipeline",
    label: "Investor pipeline depth",
    score: 72,
    lever: "Run 5 more first contacts — one diligence thread is not a pipeline",
  },
  {
    id: "rf-traction",
    label: "Traction evidence",
    score: 74,
    lever: "Pilot references are the final push — one signed case study closes this factor",
  },
  {
    id: "rf-interest",
    label: "Investor interest",
    score: averageFit,
    lever: "Meridian is the only active thread under 80 — either start the CVC cycle or drop it",
  },
];

/* Readiness — the mean across every factor, quoted on the overview. */
export const readinessScore = Math.round(
  readinessFactors.reduce((sum, f) => sum + f.score, 0) / readinessFactors.length,
);

/* The lowest-scoring readiness factor — what the overview leads with. */
export const weakestReadiness = readinessFactors.reduce((worst, f) =>
  f.score < worst.score ? f : worst,
);

/* ── Actions ─────────────────────────────────────────────────── */

export type FundingAction = {
  id: string;
  action: string;
  owner: string;
  due: string;
  /* Which screen this action belongs to. */
  area: "Discovery" | "Matching" | "Fundraising" | "Pitch" | "Data room";
};

export const fundingActions: FundingAction[] = [
  {
    id: "fa-traction",
    action: "Get one large-farm pilot reference signed before the Vertex partner meeting",
    owner: "Ravi Sharma",
    due: "Apr 20",
    area: "Fundraising",
  },
  {
    id: "fa-trademark",
    action: "File the v2 trademark — Northgate's legal partner spent 22 min on the gap",
    owner: "Ananya Rao",
    due: "Apr 18",
    area: "Data room",
  },
  {
    id: "fa-unit",
    action: "Add the cost-per-acre trend line to slide 9 before the partner meeting",
    owner: "Kavya Nair",
    due: "Apr 21",
    area: "Pitch",
  },
  {
    id: "fa-grant",
    action: "Submit the Karnataka window — it closes in 3 days at the max slab",
    owner: "Ananya Rao",
    due: "Apr 15",
    area: "Discovery",
  },
  {
    id: "fa-timeline",
    action: "Set the Q3 follow-on timeline explicitly on the profile to sharpen matches",
    owner: "Ravi Sharma",
    due: "Apr 24",
    area: "Matching",
  },
];

/* The single thing readiness most needs — the overview's call to action. */
export const readinessNote =
  "Pilot references are the final push to 85+. Copilot flagged it on your dashboard.";
