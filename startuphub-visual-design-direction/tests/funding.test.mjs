/**
 * Funding workspace tests — same dependency-free Node runner as the
 * customers, market, incubation, mentors, ipr, resources and product
 * suites.
 *
 * The funding screens used to carry the same investors in three files
 * and the same data-room sections in two, so this suite guards the
 * invariants that keep one ledger honest:
 *
 *   1. Every screen reads the shared funding ledger.
 *   2. The headline numbers are derived. Readiness, the round's
 *      progress, the data-room completeness and the deck average are
 *      computed from raw records, never typed in twice.
 *   3. Commitments point at investors that exist, and the use of
 *      funds totals exactly 100.
 *   4. Nothing links to a route that does not exist, and no screen
 *      is still flagged as soon.
 */

import { test, describe, before } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const app = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(app, p), "utf8");

const routes = {
  "/founder/funding": {
    page: "src/app/(app)/founder/funding/page.tsx",
    component: "src/users/startup/components/funding/funding.tsx",
  },
  "/founder/funding/discovery": {
    page: "src/app/(app)/founder/funding/discovery/page.tsx",
    component: "src/users/startup/components/funding/discovery.tsx",
  },
  "/founder/funding/matching": {
    page: "src/app/(app)/founder/funding/matching/page.tsx",
    component: "src/users/startup/components/funding/matching.tsx",
  },
  "/founder/funding/fundraising": {
    page: "src/app/(app)/founder/funding/fundraising/page.tsx",
    component: "src/users/startup/components/funding/fundraising.tsx",
  },
  "/founder/funding/pitch": {
    page: "src/app/(app)/founder/funding/pitch/page.tsx",
    component: "src/users/startup/components/funding/pitch.tsx",
  },
  "/founder/funding/data-room": {
    page: "src/app/(app)/founder/funding/data-room/page.tsx",
    component: "src/users/startup/components/funding/data-room.tsx",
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

describe("funding routes", () => {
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

    test(`${href} component reads the shared funding ledger`, () => {
      const src = read(files.component);
      assert.match(
        src,
        /from "@\/users\/startup\/constants\/funding-data"/,
        "the screen no longer reads the shared funding data",
      );
    });
  }

  test("every nav href points at a route that exists", () => {
    const nav = read("src/users/startup/constants/founder-nav.ts");
    const hrefs = [...nav.matchAll(/href: "(\/founder[^"#]*)"/g)].map((m) => m[1]);
    assert.ok(hrefs.length > 0, "no founder nav hrefs found");
    for (const href of hrefs) {
      if (!href.startsWith("/founder/funding")) continue;
      assert.ok(
        founderRoutes.has(href),
        `${href} is in the nav but has no route file`,
      );
    }
  });
});

describe("funding navigation", () => {
  const nav = read("src/users/startup/constants/founder-nav.ts");

  test("the funding group lists all six screens", () => {
    assert.match(nav, /\{ name: "Funding Overview", href: "\/founder\/funding" \}/);
    assert.match(nav, /\{ name: "Funding Discovery", href: "\/founder\/funding\/discovery" \}/);
    assert.match(nav, /\{ name: "Investor Matching", href: "\/founder\/funding\/matching" \}/);
    assert.match(nav, /\{ name: "Fundraising", href: "\/founder\/funding\/fundraising" \}/);
    assert.match(nav, /\{ name: "Pitch Deck", href: "\/founder\/funding\/pitch" \}/);
    assert.match(nav, /\{ name: "Data Room", href: "\/founder\/funding\/data-room" \}/);
  });

  test("no funding screen is still flagged as soon", () => {
    const implemented = [
      "Funding Overview",
      "Funding Discovery",
      "Investor Matching",
      "Fundraising",
      "Pitch Deck",
      "Data Room",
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

describe("funding data", () => {
  let data;

  before(async () => {
    data = await import("../src/users/startup/constants/funding-data.ts");
  });

  test("investors are unique and every fit and ticket is in range", () => {
    const ids = new Set(data.investors.map((i) => i.id));
    assert.equal(ids.size, data.investors.length, "two investors share an id");
    for (const i of data.investors) {
      assert.ok(i.name, "an investor has no name");
      assert.ok(i.fit >= 0 && i.fit <= 100, `investor "${i.name}" has a bad fit`);
      assert.ok(i.ticketLakh > 0, `investor "${i.name}" has no numeric ticket`);
      assert.ok(i.thesis, `investor "${i.name}" has no thesis`);
      assert.ok(i.status, `investor "${i.name}" has no pipeline status`);
      assert.ok(i.reasons.length > 0, `investor "${i.name}" has no match reasons`);
    }
  });

  test("the average fit is computed from the investors", () => {
    const avg = Math.round(
      data.investors.reduce((sum, i) => sum + i.fit, 0) / data.investors.length,
    );
    assert.equal(data.averageFit, avg);
    assert.ok(data.averageFit > 0 && data.averageFit <= 100, "average fit out of range");
  });

  test("the top match is the best-fitting investor", () => {
    assert.equal(
      data.topMatch.fit,
      Math.max(...data.investors.map((i) => i.fit)),
      "topMatch is not the best fit",
    );
  });

  test("active investors exclude passed and signed conversations", () => {
    assert.ok(data.activeInvestors.length > 0, "no active investors");
    for (const i of data.activeInvestors) {
      assert.notEqual(i.status, "Passed", "a passed investor is shown as active");
      assert.notEqual(i.status, "Term stage", "a signed investor is shown as active");
    }
  });

  test("grants carry amounts, deadlines and a fit in range", () => {
    const ids = new Set(data.grants.map((g) => g.id));
    assert.equal(ids.size, data.grants.length, "two grants share an id");
    for (const g of data.grants) {
      assert.ok(g.name, "a grant has no name");
      assert.ok(g.amountLakh > 0, `grant "${g.name}" has no numeric amount`);
      assert.ok(typeof g.daysLeft === "number", `grant "${g.name}" has no daysLeft`);
      assert.ok(g.fit >= 0 && g.fit <= 100, `grant "${g.name}" has a bad fit`);
      assert.ok(g.note, `grant "${g.name}" has no note`);
    }
  });

  test("the non-dilutive total and next close are computed", () => {
    const total = data.grants.reduce((sum, g) => sum + g.amountLakh, 0);
    assert.equal(data.totalGrantLakh, total);
    assert.equal(
      data.nextGrantClose.daysLeft,
      Math.min(...data.grants.map((g) => g.daysLeft)),
      "nextGrantClose is not the soonest deadline",
    );
  });

  test("the pipeline counts are derived from the investors", () => {
    const sum = Object.values(data.pipelineCounts).reduce((a, b) => a + b, 0);
    assert.equal(sum, data.investors.length, "pipeline counts do not cover every investor");
    for (const stage of data.pipeline) {
      assert.ok(
        typeof data.pipelineCounts[stage.stage] === "number",
        `no count for stage "${stage.stage}"`,
      );
      assert.ok(stage.pct >= 0 && stage.pct <= 100, `stage "${stage.stage}" has a bad pct`);
    }
    for (const row of data.pipelineByStage) {
      assert.ok(typeof row.count === "number", "pipeline row is missing a count");
    }
  });

  test("every commitment points at an investor that exists", () => {
    const ids = new Set(data.investors.map((i) => i.id));
    assert.ok(data.commitments.length > 0, "no commitments recorded");
    for (const c of data.commitments) {
      assert.ok(ids.has(c.investorId), `commitment "${c.id}" points at no investor`);
      assert.ok(c.amountLakh > 0, `commitment "${c.id}" has no amount`);
      assert.ok(c.date, `commitment "${c.id}" has no date`);
      assert.ok(c.note, `commitment "${c.id}" has no note`);
    }
  });

  test("the round's progress is computed from the commitments", () => {
    const signed = data.commitments
      .filter((c) => c.status === "Signed")
      .reduce((sum, c) => sum + c.amountLakh, 0);
    const verbal = data.commitments
      .filter((c) => c.status === "In diligence" || c.status === "Intro call")
      .reduce((sum, c) => sum + c.amountLakh, 0);

    assert.equal(data.signedLakh, signed);
    assert.equal(data.verbalLakh, verbal);
    assert.equal(data.coveredLakh, signed + verbal);
    assert.equal(data.roundProgress, Math.round((signed / data.round.targetLakh) * 100));
    assert.equal(data.coveredProgress, Math.round(((signed + verbal) / data.round.targetLakh) * 100));
    assert.equal(data.remainingLakh, data.round.targetLakh - (signed + verbal));
    assert.ok(data.round.targetLakh > 0, "the round has no target");
    assert.ok(data.remainingLakh >= 0, "the round is oversubscribed past its target");
    assert.ok(data.roundProgress >= 0 && data.roundProgress <= 100, "round progress out of range");
  });

  test("the use of funds totals exactly 100", () => {
    assert.equal(data.useOfFundsTotal, 100, "use of funds does not total 100");
    for (const u of data.useOfFunds) {
      assert.ok(u.label, "a use-of-funds line has no label");
      assert.ok(u.pct > 0, `use-of-funds line "${u.label}" has no share`);
      assert.ok(u.note, `use-of-funds line "${u.label}" has no note`);
    }
  });

  test("every milestone costs something and names what it proves", () => {
    assert.ok(data.milestones.length > 0, "no milestones recorded");
    const ids = new Set(data.milestones.map((m) => m.id));
    assert.equal(ids.size, data.milestones.length, "two milestones share an id");
    for (const m of data.milestones) {
      assert.ok(m.name, "a milestone has no name");
      assert.ok(m.costLakh > 0, `milestone "${m.name}" has no cost`);
      assert.ok(m.proves, `milestone "${m.name}" does not say what it proves`);
      assert.ok(m.progress >= 0 && m.progress <= 100, `milestone "${m.name}" has a bad progress`);
      assert.ok(m.due, `milestone "${m.name}" has no due date`);
    }
    const cost = data.milestones.reduce((sum, m) => sum + m.costLakh, 0);
    assert.equal(data.milestoneCostLakh, cost);
  });

  test("the data-room sections cover every document", () => {
    const ids = new Set(data.dataRoomSections.map((s) => s.id));
    assert.equal(ids.size, data.dataRoomSections.length, "two sections share an id");
    const docs = data.dataRoomSections.reduce((sum, s) => sum + s.docs, 0);
    assert.equal(data.totalDocs, docs, "totalDocs does not cover every section");
    for (const s of data.dataRoomSections) {
      assert.ok(s.name, "a section has no name");
      assert.ok(s.docs > 0, `section "${s.name}" has no documents`);
      assert.ok(
        s.completeness >= 0 && s.completeness <= 100,
        `section "${s.name}" has a bad completeness`,
      );
      assert.ok(s.access, `section "${s.name}" has no access note`);
      assert.ok(s.owner, `section "${s.name}" has no owner`);
    }
  });

  test("the data-room completeness is weighted by documents", () => {
    const weighted = Math.round(
      data.dataRoomSections.reduce((sum, s) => sum + s.completeness * s.docs, 0) /
        data.totalDocs,
    );
    assert.equal(data.dataRoomWeighted, weighted);
    assert.ok(data.dataRoomWeighted > 0 && data.dataRoomWeighted <= 100);
    assert.equal(
      data.weakestSection.completeness,
      Math.min(...data.dataRoomSections.map((s) => s.completeness)),
      "weakestSection is not the least complete",
    );
  });

  test("the decks and their feedback are complete", () => {
    const ids = new Set(data.decks.map((d) => d.id));
    assert.equal(ids.size, data.decks.length, "two decks share an id");
    for (const d of data.decks) {
      assert.ok(d.name, "a deck has no name");
      assert.ok(d.version, `deck "${d.name}" has no version`);
      assert.ok(d.views >= 0, `deck "${d.name}" has a bad view count`);
      assert.ok(d.score >= 0 && d.score <= 100, `deck "${d.name}" has a bad score`);
      assert.ok(d.audience, `deck "${d.name}" has no audience`);
    }
    const avg = Math.round(data.decks.reduce((sum, d) => sum + d.score, 0) / data.decks.length);
    assert.equal(data.averageDeckScore, avg);
    assert.equal(
      data.totalDeckViews,
      data.decks.reduce((sum, d) => sum + d.views, 0),
    );
    for (const f of data.deckFeedback) {
      assert.ok(f.slide, "a feedback note has no slide");
      assert.ok(f.note, `feedback for "${f.slide}" has no note`);
      assert.ok(f.score >= 0 && f.score <= 100, `feedback for "${f.slide}" has a bad score`);
    }
  });

  test("the fit profile is computed from its factors", () => {
    const avg = Math.round(
      data.fitFactors.reduce((sum, f) => sum + f.score, 0) / data.fitFactors.length,
    );
    assert.equal(data.fitProfileScore, avg);
    for (const f of data.fitFactors) {
      assert.ok(f.label, "a fit factor has no label");
      assert.ok(f.score >= 0 && f.score <= 100, `fit factor "${f.label}" has a bad score`);
    }
    assert.ok(data.fitProfileScore > 0 && data.fitProfileScore <= 100);
  });

  test("the match explanations are the two best investors", () => {
    assert.equal(data.matchExplanations.length, 2);
    const best = [...data.investors].sort((a, b) => b.fit - a.fit).slice(0, 2);
    assert.deepEqual(
      data.matchExplanations.map((i) => i.id),
      best.map((i) => i.id),
      "matchExplanations are not the two best-fitting investors",
    );
    for (const i of data.matchExplanations) {
      assert.ok(i.reasons.length > 0, `investor "${i.name}" has no match reasons`);
    }
  });

  test("readiness is the mean of its factors and the factors are real numbers", () => {
    const avg = Math.round(
      data.readinessFactors.reduce((sum, f) => sum + f.score, 0) /
        data.readinessFactors.length,
    );
    assert.equal(data.readinessScore, avg, "readiness is not the mean of its factors");
    assert.ok(data.readinessScore > 0 && data.readinessScore <= 100);

    const byId = Object.fromEntries(data.readinessFactors.map((f) => [f.id, f]));
    /* Factors that are derived must quote the same number as the
       ledger they come from — drift here means two screens disagree. */
    assert.equal(byId["rf-dataroom"].score, data.dataRoomWeighted);
    assert.equal(byId["rf-deck"].score, data.averageDeckScore);
    assert.equal(byId["rf-interest"].score, data.averageFit);

    for (const f of data.readinessFactors) {
      assert.ok(f.label, "a readiness factor has no label");
      assert.ok(f.score >= 0 && f.score <= 100, `factor "${f.label}" has a bad score`);
      assert.ok(f.lever, `factor "${f.label}" does not say what would move it`);
    }
    assert.equal(
      data.weakestReadiness.score,
      Math.min(...data.readinessFactors.map((f) => f.score)),
      "weakestReadiness is not the lowest factor",
    );
  });

  test("every funding action names an owner, a due date and an area", () => {
    const areas = ["Discovery", "Matching", "Fundraising", "Pitch", "Data room"];
    assert.ok(data.fundingActions.length > 0, "no funding actions recorded");
    for (const a of data.fundingActions) {
      assert.ok(a.action, "an action has no description");
      assert.ok(a.owner, `action "${a.action}" has no owner`);
      assert.ok(a.due, `action "${a.action}" has no due date`);
      assert.ok(areas.includes(a.area), `action "${a.action}" has an unknown area`);
    }
    /* Every screen area should have at least one action behind it. */
    const covered = new Set(data.fundingActions.map((a) => a.area));
    for (const area of areas) {
      assert.ok(covered.has(area), `nothing is queued for the ${area} screen`);
    }
  });
});

describe("cross-screen funding invariants", () => {
  const ledger = "src/users/startup/constants/funding-data.ts";

  test("no funding screen carries its own copy of the data", () => {
    for (const screen of Object.values(routes).map((r) => r.component)) {
      const src = read(screen);
      for (const local of [
        "const investors = [",
        "const grants = [",
        "const commitments = [",
        "const dataRoomSections = [",
        "const decks = [",
        "const fitFactors = [",
        "const useOfFunds = [",
        "const milestones = [",
        "const pipeline = [",
        "const readinessScore =",
      ]) {
        assert.equal(
          src.includes(local),
          false,
          `${screen} still declares "${local}" instead of importing it`,
        );
      }
    }
  });

  test("the overview and data room quote the same data-room number", () => {
    const overview = read("src/users/startup/components/funding/funding.tsx");
    const room = read("src/users/startup/components/funding/data-room.tsx");
    assert.match(overview, /dataRoomWeighted/, "the overview does not use the ledger's completeness");
    assert.match(room, /dataRoomWeighted/, "the data room does not use the ledger's completeness");
  });

  test("the overview quotes the ledger's readiness score", () => {
    const overview = read("src/users/startup/components/funding/funding.tsx");
    assert.match(overview, /readinessScore/, "the overview hardcodes its own readiness score");
    assert.match(overview, /roundProgress/, "the overview hardcodes its own round progress");
  });

  test("the fundraising screen renders the round's derived numbers", () => {
    const src = read("src/users/startup/components/funding/fundraising.tsx");
    for (const token of [
      "signedLakh",
      "coveredLakh",
      "remainingLakh",
      "roundProgress",
      "useOfFundsTotal",
      "milestoneCostLakh",
      "commitments",
      "useOfFunds",
      "milestones",
    ]) {
      assert.ok(src.includes(token), `the fundraising screen does not render "${token}"`);
    }
  });

  test("the ledger file itself compiles to exports the screens import", () => {
    const src = read(ledger);
    for (const name of [
      "readinessScore",
      "roundProgress",
      "dataRoomWeighted",
      "averageDeckScore",
      "averageFit",
      "useOfFundsTotal",
    ]) {
      assert.match(
        src,
        new RegExp(`export const ${name}`),
        `the ledger does not export ${name}`,
      );
    }
  });
});

describe("http smoke (requires dev server on :3000)", () => {
  test("all six funding routes return 200 with content", async (t) => {
    let up = true;
    try {
      const probe = await fetch("http://localhost:3000/founder/funding", {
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
      assert.equal(
        html.includes("is being assembled"),
        false,
        `${href} is still showing the placeholder`,
      );
    }
  });
});
