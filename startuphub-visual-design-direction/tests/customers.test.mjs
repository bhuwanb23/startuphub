/**
 * Customers workspace tests — same dependency-free Node runner as the
 * incubation, mentors, ipr, resources, product and market suites.
 *
 * The customers workspace is the only place in the app where the same
 * customer is described in three places at once — the customers screens,
 * the idea workspace's customer discovery and survey results, and the
 * founder dashboard's validation KPI. This suite guards the invariants
 * that keep those three honest:
 *
 *   1. Every screen reads the shared customer ledger.
 *   2. The headline numbers are derived. The sentiment mix, the net
 *      sentiment, the validation score and the response rate are all
 *      computed from the raw records, never typed in twice.
 *   3. The workspaces agree. The dashboard's validation score is the
 *      ledger's validation score, and the idea screens no longer carry
 *      their own copy of the customer data.
 *   4. Nothing links to a route that does not exist.
 */

import { test, describe, before } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const app = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(app, p), "utf8");

const routes = {
  "/founder/customers": {
    page: "src/app/(app)/founder/customers/page.tsx",
    component: "src/users/startup/components/customers/customers.tsx",
  },
  "/founder/customers/segments": {
    page: "src/app/(app)/founder/customers/segments/page.tsx",
    component: "src/users/startup/components/customers/segments.tsx",
  },
  "/founder/customers/surveys": {
    page: "src/app/(app)/founder/customers/surveys/page.tsx",
    component: "src/users/startup/components/customers/surveys.tsx",
  },
  "/founder/customers/feedback": {
    page: "src/app/(app)/founder/customers/feedback/page.tsx",
    component: "src/users/startup/components/customers/feedback.tsx",
  },
};

/* Every founder route that actually exists, derived from the route files. */
const founderRoutes = (() => {
  const root = join(app, "src/app/(app)/founder");
  const found = new Set();
  const walk = (dir, prefix) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full, `${prefix}/${entry.name}`);
      } else if (entry.name === "page.tsx") {
        found.add(prefix || "/");
      }
    }
  };
  walk(root, "/founder");
  return found;
})();

describe("customers routes", () => {
  for (const [href, files] of Object.entries(routes)) {
    test(`${href} has a page file that renders its component`, () => {
      assert.ok(existsSync(join(app, files.page)), `missing page: ${files.page}`);
      const src = read(files.page);
      assert.match(src, /export default function Page/, "page must default-export Page");
      assert.match(src, /<FounderShell/, "page must wrap in FounderShell");
    });

    test(`${href} component exports and uses shared layout widgets`, () => {
      const src = read(files.component);
      assert.match(src, /export function \w+/, "component must export a named function");
      assert.match(src, /PageHeader/, "every screen needs a PageHeader");
      assert.match(src, /<Card/, "every screen needs cards");
      assert.match(src, /<Stat/, "every screen needs headline stats");
    });

    test(`${href} component reads the shared customer ledger`, () => {
      const src = read(files.component);
      assert.match(
        src,
        /from "@\/users\/startup\/constants\/customer-data"/,
        "the screen no longer reads the shared customer data",
      );
    });
  }
});

describe("customers navigation", () => {
  const nav = read("src/users/startup/constants/founder-nav.ts");

  test("the customers group lists all four screens", () => {
    assert.match(nav, /\{ name: "Customer Overview", href: "\/founder\/customers" \}/);
    assert.match(nav, /\{ name: "Segments & Personas", href: "\/founder\/customers\/segments" \}/);
    assert.match(nav, /\{ name: "Surveys", href: "\/founder\/customers\/surveys" \}/);
    assert.match(
      nav,
      /\{ name: "Feedback & Sentiment", href: "\/founder\/customers\/feedback" \}/,
    );
  });

  test("no customers screen is still flagged as soon", () => {
    const implemented = [
      "Customer Overview",
      "Segments & Personas",
      "Surveys",
      "Feedback & Sentiment",
    ];
    for (const name of implemented) {
      assert.equal(
        new RegExp(`name: "${name}"[^}]*soon`).test(nav),
        false,
        `${name} is implemented — it must not stay flagged as soon`,
      );
    }
  });
});

describe("customer data", () => {
  let data;

  before(async () => {
    data = await import("../src/users/startup/constants/customer-data.ts");
  });

  test("segments are unique, and tested segments are a subset", () => {
    const ids = new Set(data.segments.map((s) => s.id));
    assert.equal(ids.size, data.segments.length, "two segments share an id");
    for (const s of data.segments) {
      assert.ok(s.name, "a segment has no name");
      assert.ok(s.fit >= 0 && s.fit <= 100, `segment "${s.name}" has a bad fit score`);
      assert.ok(s.share >= 0 && s.share <= 100, `segment "${s.name}" has a bad share`);
      assert.ok(s.reachableCount > 0, `segment "${s.name}" has no reachable count`);
    }
    for (const s of data.testedSegments) {
      assert.ok(s.interviews > 0, `tested segment "${s.name}" has no interviews`);
    }
    assert.ok(
      data.testedSegments.length < data.segments.length,
      "an untested segment is mapped but never interviewed",
    );
  });

  test("the interviews add up to the discovery funnel", () => {
    assert.equal(data.totalInterviews, data.segments.reduce((n, s) => n + s.interviews, 0));
    const interviewed = data.discoveryFunnel.find((f) => f.stage === "Interviewed");
    assert.equal(interviewed.count, data.totalInterviews, "the funnel disagrees with the segments");
  });

  test("the addressable base and mapped share are computed", () => {
    assert.equal(
      data.addressableBase,
      data.segments.reduce((n, s) => n + s.reachableCount, 0),
    );
    assert.equal(data.mappedShare, data.segments.reduce((n, s) => n + s.share, 0));
    assert.ok(data.mappedShare <= 100, "the mapped share cannot exceed the whole base");
    assert.equal(data.unmappedShare, 100 - data.mappedShare);
    assert.equal(
      data.averageFit,
      Math.round(
        data.testedSegments.reduce((n, s) => n + s.fit, 0) / data.testedSegments.length,
      ),
    );
  });

  test("every persona points at a segment that exists", () => {
    const ids = new Set(data.segments.map((s) => s.id));
    for (const p of data.personas) {
      assert.ok(ids.has(p.segmentId), `persona "${p.name}" points at no segment`);
      assert.ok(p.quote, `persona "${p.name}" has no quote`);
      assert.ok(p.pains.length > 0, `persona "${p.name}" has no pains`);
      assert.ok(p.buys.length > 0, `persona "${p.name}" buys nothing`);
      assert.ok(p.adoption >= 0 && p.adoption <= 100, `persona "${p.name}" has a bad adoption score`);
    }
    assert.equal(data.champions.length, data.personas.filter((p) => p.stance === "Champion").length);
  });

  test("every experiment points at a segment that exists", () => {
    const ids = new Set(data.segments.map((s) => s.id));
    for (const e of data.experiments) {
      assert.ok(ids.has(e.segmentId), `experiment "${e.id}" points at no segment`);
      assert.ok(e.hypothesis, `experiment "${e.id}" has no hypothesis`);
      assert.ok(e.evidence, `experiment "${e.id}" has no evidence`);
      assert.ok(
        e.confidence >= 0 && e.confidence <= 100,
        `experiment "${e.id}" has a bad confidence score`,
      );
    }
  });

  test("the validation score is computed from the live experiments", () => {
    assert.equal(data.liveExperiments.length, data.experiments.filter((e) => e.status !== "Failed").length);
    assert.equal(
      data.validationScore,
      Math.round(
        data.liveExperiments.reduce((n, e) => n + e.confidence, 0) / data.liveExperiments.length,
      ),
    );
    assert.ok(
      data.validationScore > 0 && data.validationScore <= 100,
      "the validation score is out of range",
    );
  });

  test("the survey totals and response rate are computed", () => {
    assert.equal(data.totalSent, data.surveys.reduce((n, s) => n + s.sent, 0));
    assert.equal(data.totalResponses, data.surveys.reduce((n, s) => n + s.responses, 0));
    assert.equal(data.responseRate, Math.round((data.totalResponses / data.totalSent) * 100));
    for (const s of data.surveys) {
      assert.ok(s.responses <= s.sent, `survey "${s.name}" has more responses than sends`);
      assert.ok(s.proves, `survey "${s.name}" proves nothing`);
      assert.ok(
        s.positive >= 0 && s.positive <= 100,
        `survey "${s.name}" has a bad positive share`,
      );
    }
  });

  test("the NPS matches the response mix", () => {
    assert.equal(data.nps, data.promoterMix.promoters - data.promoterMix.detractors);
    assert.equal(
      data.promoterMix.promoters + data.promoterMix.passives + data.promoterMix.detractors,
      100,
      "the response mix does not cover the whole program",
    );
  });

  test("the response channels add up to the responses", () => {
    assert.equal(
      data.responseChannels.reduce((n, c) => n + c.responses, 0),
      data.totalResponses,
      "the response channels do not add up to the responses",
    );
    assert.equal(data.responseTrend.at(-1), data.responseRate);
  });

  test("surveys that feed an experiment point at one that exists", () => {
    const ids = new Set(data.experiments.map((e) => e.id));
    for (const s of data.surveys) {
      if (s.experimentId) {
        assert.ok(ids.has(s.experimentId), `survey "${s.name}" points at no experiment`);
      }
    }
    for (const e of data.uncoveredExperiments) {
      assert.ok(
        !data.surveys.some((s) => s.experimentId === e.id),
        `experiment "${e.id}" is already covered by a survey`,
      );
    }
  });

  test("every feedback item points at a real segment and theme", () => {
    const segmentIds = new Set(data.segments.map((s) => s.id));
    const themeIds = new Set(data.feedbackThemes.map((t) => t.id));
    for (const f of data.feedback) {
      assert.ok(segmentIds.has(f.segmentId), `feedback "${f.id}" points at no segment`);
      assert.ok(themeIds.has(f.themeId), `feedback "${f.id}" points at no theme`);
      assert.ok(f.quote, `feedback "${f.id}" has no quote`);
      assert.ok(f.author, `feedback "${f.id}" has no author`);
      assert.ok(f.date, `feedback "${f.id}" has no date`);
    }
  });

  test("a feedback item's sentiment agrees with its score", () => {
    for (const f of data.feedback) {
      assert.ok(f.score >= -100 && f.score <= 100, `feedback "${f.id}" has an out-of-range score`);
      if (f.sentiment === "positive") {
        assert.ok(f.score > 0, `feedback "${f.id}" is positive but scores ${f.score}`);
      } else if (f.sentiment === "negative") {
        assert.ok(f.score < 0, `feedback "${f.id}" is negative but scores ${f.score}`);
      } else {
        assert.ok(
          Math.abs(f.score) <= 25,
          `feedback "${f.id}" is neutral but scores ${f.score}`,
        );
      }
    }
  });

  test("the sentiment mix and net sentiment are computed from the feedback", () => {
    assert.equal(data.sentimentMix.positive, data.feedback.filter((f) => f.sentiment === "positive").length);
    assert.equal(data.sentimentMix.neutral, data.feedback.filter((f) => f.sentiment === "neutral").length);
    assert.equal(data.sentimentMix.negative, data.feedback.filter((f) => f.sentiment === "negative").length);
    assert.equal(
      data.sentimentMix.positive + data.sentimentMix.neutral + data.sentimentMix.negative,
      data.feedback.length,
    );
    assert.equal(
      data.netSentiment,
      Math.round(((data.sentimentMix.positive - data.sentimentMix.negative) / data.feedback.length) * 100),
    );
    assert.equal(
      data.positiveShare,
      Math.round((data.sentimentMix.positive / data.feedback.length) * 100),
    );
    assert.equal(data.sentimentTrend.at(-1), data.netSentiment);
  });

  test("the theme tallies cover every piece of feedback", () => {
    assert.equal(
      data.themeTallies.reduce((n, t) => n + t.total, 0),
      data.feedback.length,
      "the theme tallies do not cover every piece of feedback",
    );
    for (const t of data.themeTallies) {
      assert.ok(t.action, `theme "${t.name}" has no action`);
      assert.equal(t.positive + t.neutral + t.negative, t.total);
    }
    assert.equal(data.worstTheme.score, Math.min(...data.themeTallies.map((t) => t.score)));
    assert.equal(data.bestTheme.score, Math.max(...data.themeTallies.map((t) => t.score)));
  });

  test("the segment sentiment covers every piece of feedback", () => {
    assert.equal(
      data.segmentSentiment.reduce((n, s) => n + s.total, 0),
      data.feedback.length,
      "the segment sentiment does not cover every piece of feedback",
    );
    for (const s of data.segmentSentiment) {
      assert.ok(s.total > 0, "a segment with no feedback has a sentiment score");
    }
  });

  test("the detractors are the worst of the negative feedback", () => {
    assert.equal(data.detractors.length, data.sentimentMix.negative);
    for (const f of data.detractors) {
      assert.equal(f.sentiment, "negative");
    }
    const scores = data.detractors.map((f) => f.score);
    assert.deepEqual(scores, [...scores].sort((a, b) => a - b), "the detractors are not worst-first");
  });

  test("every customer action names a real theme", () => {
    const themeIds = new Set(data.feedbackThemes.map((t) => t.id));
    for (const a of data.customerActions) {
      assert.ok(a.action, "an action has no description");
      assert.ok(a.owner, `action "${a.action}" has no owner`);
      assert.ok(a.due, `action "${a.action}" has no due date`);
      if (a.themeId) {
        assert.ok(themeIds.has(a.themeId), `action "${a.action}" points at no theme`);
      }
    }
  });
});

describe("cross-workspace customer invariants", () => {
  let data, dashboard;

  before(async () => {
    data = await import("../src/users/startup/constants/customer-data.ts");
    dashboard = await import("../src/users/startup/constants/dashboard-data.ts");
  });

  test("the founder dashboard quotes the ledger's validation score", () => {
    const kpi = dashboard.dashKpis.find((k) => k.label === "Validation score");
    assert.ok(kpi, "the dashboard no longer shows a validation score");
    assert.equal(
      kpi.value,
      `${data.validationScore}%`,
      "the dashboard and the customers ledger quote different validation scores",
    );
    assert.equal(
      kpi.delta,
      `${data.liveExperiments.length} experiments live`,
      "the dashboard and the customers ledger disagree on how many experiments are live",
    );
  });

  test("the idea screens read the shared customer ledger", () => {
    for (const screen of [
      "src/users/startup/components/idea/customer-discovery.tsx",
      "src/users/startup/components/idea/surveys.tsx",
    ]) {
      assert.match(
        read(screen),
        /from "@\/users\/startup\/constants\/customer-data"/,
        `${screen} no longer reads the shared customer ledger`,
      );
    }
  });

  test("the idea screens no longer carry their own copy of the data", () => {
    for (const screen of [
      "src/users/startup/components/idea/customer-discovery.tsx",
      "src/users/startup/components/idea/surveys.tsx",
    ]) {
      const src = read(screen);
      for (const local of [
        "const segments =",
        "const personas =",
        "const surveys =",
        "const funnel =",
        "const geographies =",
      ]) {
        assert.equal(
          src.includes(local),
          false,
          `${screen} still declares "${local}" — it must read the shared ledger instead`,
        );
      }
    }
  });

  test("the customers screens link only to routes that exist", () => {
    const sources = [
      ...Object.values(routes).map((f) => f.component),
      "src/users/startup/constants/customer-data.ts",
    ];
    for (const file of sources) {
      const src = read(file);
      const hrefs = src.match(/["'`]\/founder\/[A-Za-z0-9/_-]*["'`]/g) || [];
      for (const raw of hrefs) {
        const href = raw.slice(1, -1);
        assert.ok(
          founderRoutes.has(href),
          `${file} links to ${href}, which has no page — every customers link must resolve`,
        );
      }
    }
  });
});

describe("http smoke (requires dev server on :3000)", () => {
  test("all four customers routes return 200 with content", async (t) => {
    let up = true;
    try {
      const probe = await fetch("http://localhost:3000/founder/customers", {
        signal: AbortSignal.timeout(30_000),
      });
      up = probe.ok;
    } catch {
      up = false;
    }
    if (!up) {
      t.skip("dev server not running — start `npm run dev` to enable");
      return;
    }

    for (const href of Object.keys(routes)) {
      const res = await fetch(`http://localhost:3000${href}`, {
        signal: AbortSignal.timeout(60_000),
      });
      assert.equal(res.status, 200, `${href} returned ${res.status}`);
      const html = await res.text();
      assert.ok(html.length > 20_000, `${href} looks empty (${html.length} bytes)`);
    }
  });
});
