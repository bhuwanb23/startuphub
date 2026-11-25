/* Market intelligence — every figure on this page is published by the named
   source and carries its own as-of date. Nothing here is illustrative.

   Rules for editing this file:
   1. Never round a published number into a nicer one.
   2. Never mix a fiscal year and a calendar year in the same series.
   3. If two trackers disagree, keep both and label the methodology — the
      disagreement is the story, not a bug to average away.
   4. Every new figure needs a `provenance` entry and a line in `sources`. */

export const compiledOn = "25 November 2026";

export type Provenance = { source: string; asOf: string; href?: string };

export type Kpi = {
  id: "startups" | "jobs" | "capital" | "unicorns" | "patents" | "fof";
  label: string;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  delta: string;
  tone: "up" | "down" | "flat";
  note: string;
  provenance: Provenance;
};

/* ── The state of play ──────────────────────────────────────────────────── */
export const kpis: Kpi[] = [
  {
    id: "startups",
    label: "DPIIT-recognised startups",
    value: 2.62,
    decimals: 2,
    suffix: " lakh",
    delta: "+51.6% recognitions YoY",
    tone: "up",
    note: "From fewer than 500 in 2014 — the world's third-largest ecosystem.",
    provenance: {
      source: "PIB · National Entrepreneurship Day",
      asOf: "Nov 2026",
      href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2334411",
    },
  },
  {
    id: "jobs",
    label: "Direct jobs reported",
    value: 25.42,
    decimals: 2,
    suffix: " lakh",
    delta: "+36.1% YoY",
    tone: "up",
    note: "Reported by recognised startups across 770+ districts and 56 industries.",
    provenance: {
      source: "PIB",
      asOf: "Oct 2026",
      href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2328842",
    },
  },
  {
    id: "capital",
    label: "Tech funding, FY 2025-26",
    value: 11.7,
    decimals: 1,
    prefix: "$",
    suffix: "B",
    delta: "−17% in CY 2025",
    tone: "down",
    note: "Fourth most funded tech ecosystem globally, ahead of Germany and France.",
    provenance: {
      source: "Tracxn · Annual funding report",
      asOf: "FY 2025-26",
      href: "https://tracxn.com/d/insights/market-reports/india-tech-annual-funding-report-fy-2025-2026/__bWhXNDL19uUgmF-ED7axBlmbGfcJ2AEuVTbkQiUWFRM",
    },
  },
  {
    id: "unicorns",
    label: "Unicorns tracked",
    value: 125,
    delta: "6 minted in FY 2025-26",
    tone: "flat",
    note: "94 still private, 31 already exited. Inc42 counts 133; Hurun counts 61 India-based.",
    provenance: {
      source: "Tracxn unicorn tracker",
      asOf: "FY 2025-26",
      href: "https://tracxn.com/d/insights/market-reports/india-tech-annual-funding-report-fy-2025-2026/__bWhXNDL19uUgmF-ED7axBlmbGfcJ2AEuVTbkQiUWFRM",
    },
  },
  {
    id: "patents",
    label: "Patent applications, 2025",
    value: 105163,
    delta: "+37.5% YoY",
    tone: "up",
    note: "India crossed 100,000 annual filings for the first time — a seventh straight year of double-digit growth.",
    provenance: {
      source: "WIPO · World IP Indicators 2026",
      asOf: "CY 2025",
      href: "https://www.wipo.int/pressroom/en/articles/2026/article_0017.html",
    },
  },
  {
    id: "fof",
    label: "Startups funded by the Fund of Funds",
    value: 1475,
    delta: "₹28,254 Cr deployed",
    tone: "up",
    note: "Channelled through 166 SEBI-registered AIFs that SIDBI has committed ₹12,623 Cr to.",
    provenance: {
      source: "PIB",
      asOf: "Oct 2026",
      href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2334411",
    },
  },
];

/* ── Ten-year series ─────────────────────────────────────────────────────── */
export type SeriesKey = "recognitions" | "patents" | "capital";

export type SeriesPoint = { x: string; y: number };

export type Series = {
  tab: string;
  title: string;
  unit: string;
  points: SeriesPoint[];
  headline: (latest: SeriesPoint, previous?: SeriesPoint) => string;
  source: string;
  href: string;
  footnote: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
};

/* Uses a true minus sign (U+2212) so the chart labels match the data file. */
const change = (latest: SeriesPoint, previous?: SeriesPoint) =>
  previous && previous.y !== 0
    ? `${(((latest.y - previous.y) / previous.y) * 100)
        .toFixed(1)
        .replace("-", "−")}% vs ${previous.x}`
    : "First year on record";

export const series: Record<SeriesKey, Series> = {
  recognitions: {
    tab: "Recognitions",
    title: "Startup recognitions issued per fiscal year",
    unit: "DPIIT certificates",
    points: [
      { x: "FY17", y: 743 },
      { x: "FY18", y: 7966 },
      { x: "FY19", y: 8625 },
      { x: "FY20", y: 13139 },
      { x: "FY21", y: 16342 },
      { x: "FY22", y: 21361 },
      { x: "FY23", y: 29687 },
      { x: "FY24", y: 34200 },
      { x: "FY25", y: 36440 },
      { x: "FY26*", y: 38632 },
    ],
    headline: (latest, previous) => change(latest, previous),
    source: "DPIIT Annual Report 2025-26",
    href: "https://www.dpiit.gov.in/static/uploads/2026/03/863a5fef349d79a1bba316c4b51eaacb.pdf",
    footnote:
      "*FY26 runs to 31 December 2025 (nine months). Certificates include approved, cancelled and expired recognitions. Fiscal years end 31 March.",
  },
  patents: {
    tab: "Patent filings",
    title: "Patent applications filed in India per fiscal year",
    unit: "applications",
    points: [
      { x: "FY21", y: 58503 },
      { x: "FY22", y: 66440 },
      { x: "FY23", y: 82811 },
      { x: "FY24", y: 92168 },
      { x: "FY25", y: 110375 },
    ],
    headline: (latest, previous) => change(latest, previous),
    source: "CGPDTM Annual Report 2024-25",
    href: "https://ipindia.gov.in/storage/uploads/media/English_Annual_Report_2024-25.pdf",
    footnote:
      "All applicants, domestic and foreign. Indian applicants filed 68,201 of the FY25 total — 61.8% of all filings and 32.2% more than the year before.",
  },
  capital: {
    tab: "Capital raised",
    title: "Equity raised by Indian tech startups, calendar year",
    unit: "$B, equity only",
    points: [
      { x: "2023", y: 11.0 },
      { x: "2024", y: 12.7 },
      { x: "2025", y: 10.5 },
    ],
    headline: (latest, previous) => change(latest, previous),
    prefix: "$",
    suffix: "B",
    decimals: 1,
    source: "Tracxn",
    href: "https://tracxn.com/d/insights/market-reports/india-tech-annual-funding-report-2025/__pvsyFahv-Ilo6lB2JbwcePNNWOdgWGMsVyntzEVDIn0",
    footnote:
      "Tracxn publishes three comparable calendar years on this basis. Deal count fell 39% to 1,518 in 2025 — capital held up better than volume, which is the whole story of the year.",
  },
};

/* ── Capital: where it went and who left ────────────────────────────────── */
export const fundingStages = [
  { stage: "Seed", amount: 1.3, share: 11, delta: "−15%", note: "First cheques, pre-product-market-fit" },
  { stage: "Early", amount: 4.8, share: 41, delta: "+33%", note: "Series A and B — the only stage that grew" },
  { stage: "Late", amount: 5.6, share: 48, delta: "−38%", note: "Series C and beyond, tightened sharply" },
];

export const exits = [
  { label: "IPOs", value: "47", note: "FY 2025-26 · +52% YoY" },
  { label: "Acquisitions", value: "129", note: "FY 2025-26" },
  { label: "New unicorns", value: "6", note: "FY 2025-26 · +50% YoY" },
  { label: "Startup IPOs, CY 2025", value: "18", note: "~₹20,000 Cr raised · Inc42" },
];

export const fundingCities = [
  { city: "Bengaluru", share: 33 },
  { city: "Mumbai", share: 21 },
];

export const trackers = [
  { name: "Tracxn", amount: "$10.5B", rounds: "1,518 rounds", yoy: "−17%", note: "Tech startups, equity only" },
  { name: "Inc42 Datalabs", amount: "~$11B", rounds: "936+ deals", yoy: "−8%", note: "Equity and debt, disclosed only" },
  { name: "YourStory Research", amount: "$12.10B", rounds: "1,199 deals", yoy: "—", note: "Equity, growth and debt tranches" },
  { name: "Entrackr / TheKredible", amount: "$13B", rounds: "1,250 deals", yoy: "−10%", note: "Widest deal universe, undisclosed included" },
];

/* ── Geography ───────────────────────────────────────────────────────────── */
const stateTotal = 207135;

export const states = [
  { state: "Maharashtra", count: 35992 },
  { state: "Karnataka", count: 21163 },
  { state: "Uttar Pradesh", count: 20163 },
  { state: "Delhi", count: 19913 },
  { state: "Gujarat", count: 17691 },
  { state: "Tamil Nadu", count: 13780 },
  { state: "Telangana", count: 11434 },
  { state: "Haryana", count: 10745 },
  { state: "Kerala", count: 8090 },
  { state: "Rajasthan", count: 7491 },
].map((s) => ({ ...s, pct: (s.count / stateTotal) * 100 }));

export const geography = {
  total: stateTotal,
  asOf: "31 December 2025",
  top10Share:
    (states.reduce((sum, s) => sum + s.count, 0) / stateTotal) * 100,
  nonMetro: 52,
  districts: 770,
  statesAndUts: 36,
  womenLed: 48,
  closedRecognitions: 6789,
  note:
    "Half the ecosystem now sits outside the metros. 52% of recognised startups come from non-metro cities, and more than 1.07 lakh have at least one woman director or partner.",
  provenance: {
    source: "DPIIT Annual Report 2025-26 · Lok Sabha annexure",
    asOf: "31 Dec 2025",
    href: "https://www.dpiit.gov.in/static/uploads/2026/03/863a5fef349d79a1bba316c4b51eaacb.pdf",
  },
};

/* ── Intellectual property ───────────────────────────────────────────────── */
export const ip = {
  headline: "105,163",
  headlineLabel: "patent applications filed in 2025",
  headlineDelta: "+37.5%",
  startupFilings: [
    { fy: "FY2024-25", value: 2850 },
    { fy: "FY2025-26", value: 4480 },
  ],
  facts: [
    {
      value: "19,400+",
      label: "Patent applications filed by recognised startups to date",
      note: "PIB · Apr 2026",
    },
    {
      value: "80%",
      label: "Patent fee concession for startups vs corporates",
      note: "Patents (Amendment) Rules, 2016",
    },
    {
      value: "+44%",
      label: "Growth in total IP filings over five years",
      note: "4.78 lakh (FY21) → 6.90 lakh (FY25)",
    },
    {
      value: "68,201",
      label: "Patent filings by Indian applicants in FY 2024-25",
      note: "+32.2% YoY · CGPDTM",
    },
  ],
  provenance: {
    source: "WIPO WIPI 2026 · CGPDTM · PIB",
    asOf: "CY 2025",
  },
};

/* ── Public capital ──────────────────────────────────────────────────────── */
export const ffsFlow = [
  { label: "Fund of Funds corpus", value: "₹10,000 Cr", sub: "DPIIT under the Startup India Action Plan" },
  { label: "Committed by SIDBI", value: "₹12,623 Cr", sub: "to 166 SEBI-registered AIFs" },
  { label: "Deployed by those AIFs", value: "₹28,254 Cr", sub: "2.2× the capital committed to them" },
  { label: "Reached the ground", value: "1,475", sub: "startups funded · October 2026" },
];

export const schemes = [
  {
    id: "seed",
    name: "Startup India Seed Fund",
    figures: [
      { value: "₹775.67 Cr", label: "approved" },
      { value: "4,194", label: "startups" },
      { value: "244", label: "incubators" },
    ],
    note: "Across 32 States and UTs, including 2,147 women-led startups and 2,356 from Tier-II and Tier-III cities.",
    href: "https://seedfund.startupindia.gov.in/about",
  },
  {
    id: "cgss",
    name: "Credit Guarantee Scheme",
    figures: [
      { value: "532", label: "loans guaranteed" },
      { value: "₹1,662.71 Cr", label: "guaranteed" },
      { value: "41,637", label: "jobs supported" },
    ],
    note: "Collateral-free cover doubled from ₹10 Cr to ₹20 Cr per borrower, with a 1% fee across 27 Champion Sectors.",
    href: "https://www.startupindia.gov.in/content/sih/en/credit-guarantee-scheme-for-startups.html",
  },
  {
    id: "gem",
    name: "Public procurement (GeM)",
    figures: [
      { value: "38,600+", label: "startups onboarded" },
      { value: "1,40,260", label: "orders placed" },
      { value: "₹19,190 Cr", label: "order value" },
    ],
    note: "The largest non-dilutive cheque in the ecosystem. Orders through GeM now exceed all seed funding combined.",
    href: "https://gem.gov.in/",
  },
  {
    id: "reform",
    name: "Regulatory reform",
    figures: [
      { value: "63", label: "reforms enacted" },
      { value: "0%", label: "angel tax since 2024" },
      { value: "1%", label: "guarantee fee, 27 sectors" },
    ],
    note: "Angel tax abolished, long-term capital gains harmonised for listed and unlisted shares, and pension funds permitted to invest.",
    href: "https://www.startupindia.gov.in/",
  },
];

/* ── Sources ─────────────────────────────────────────────────────────────── */
export type SourceRef = {
  title: string;
  publisher: string;
  date: string;
  covers: string;
  href: string;
  kind: "Official" | "Tracker" | "Global";
};

export const sources: SourceRef[] = [
  {
    title: "National Entrepreneurship Day backgrounder",
    publisher: "Press Information Bureau",
    date: "9 Nov 2026",
    covers: "Recognitions, jobs, and every scheme figure on this page",
    href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2334411",
    kind: "Official",
  },
  {
    title: "DPIIT Annual Report 2025-26",
    publisher: "Department for Promotion of Industry and Internal Trade",
    date: "2026",
    covers: "Yearly recognition series, State-wise split, startup IP filings",
    href: "https://www.dpiit.gov.in/static/uploads/2026/03/863a5fef349d79a1bba316c4b51eaacb.pdf",
    kind: "Official",
  },
  {
    title: "World Intellectual Property Indicators 2026",
    publisher: "WIPO",
    date: "18 Nov 2026",
    covers: "India's 105,163 patent applications and 37.5% growth",
    href: "https://www.wipo.int/pressroom/en/articles/2026/article_0017.html",
    kind: "Global",
  },
  {
    title: "Annual Report 2024-25",
    publisher: "CGPDTM, Intellectual Property India",
    date: "2025",
    covers: "Fiscal-year patent filings, grants and applicant split",
    href: "https://ipindia.gov.in/storage/uploads/media/English_Annual_Report_2024-25.pdf",
    kind: "Official",
  },
  {
    title: "India Tech Annual Funding Report, FY 2025-26",
    publisher: "Tracxn",
    date: "May 2026",
    covers: "Stage split, exits, unicorns, top sectors and cities",
    href: "https://tracxn.com/d/insights/market-reports/india-tech-annual-funding-report-fy-2025-2026/__bWhXNDL19uUgmF-ED7axBlmbGfcJ2AEuVTbkQiUWFRM",
    kind: "Tracker",
  },
  {
    title: "Annual Indian Startup Trends Report 2025",
    publisher: "Inc42 Datalabs",
    date: "Dec 2025",
    covers: "Calendar-year funding, deal count, startup IPOs",
    href: "https://inc42.com/buzz/indian-startup-funding-decline-8-yoy-to-11-bn-in-2025/",
    kind: "Tracker",
  },
  {
    title: "Annual Funding Report 2025",
    publisher: "Entrackr / TheKredible",
    date: "30 Dec 2025",
    covers: "Widest calendar-year deal universe, stage split",
    href: "https://entrackr.com/report/annual-funding-report/indian-startup-funding-drops-10-to-13-bn-in-2025-but-ipo-count-hits-record-18-10958045",
    kind: "Tracker",
  },
  {
    title: "Annual Funding Report 2025",
    publisher: "YourStory Research",
    date: "Feb 2026",
    covers: "Funding by city, sector and stage",
    href: "https://yourstory.com/cs/uploads/AnnualFundingReport2025-1772011974535.pdf",
    kind: "Tracker",
  },
];

export const methodology = [
  {
    title: "Why the funding numbers differ",
    body: "Four credible trackers put 2025 anywhere between $10.5B and $13B. Tracxn counts equity into tech startups only; Entrackr counts every disclosed deal including debt and secondaries. We show all four rather than pick the most flattering.",
  },
  {
    title: "Fiscal versus calendar year",
    body: "Government data is published by fiscal year (April–March); private trackers report calendar years. Every chart here labels which one it uses, and no series mixes the two.",
  },
  {
    title: "What we do not report",
    body: "No projections, no “market size” estimates and no index scores. If a number is a modelled estimate rather than a count, it does not appear on this page.",
  },
];
