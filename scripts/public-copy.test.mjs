// Guards public claims that were once wrong on the live site.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("no page advertises dedicated onboarding or phone support", () => {
  for (const file of [
    "app/HomeClient.tsx",
    "app/pricing/PricingClient.tsx",
    "app/small-business-saturday/SmallBusinessSaturday.tsx",
    "app/components/faqData.ts",
  ]) {
    assert.doesNotMatch(read(file), /dedicated onboarding|phone\s+support/i, file);
  }
});

test("certified payroll is not sold as the union add-on", () => {
  assert.doesNotMatch(read("app/contractors/page.tsx"), /It's the union & labor add-on|remit dues or file certified payroll/);
});

test("the health scoring post claims no inputs the score does not use", () => {
  const posts = read("app/blog/content.ts");
  const post = posts.slice(posts.indexOf("reduce-churn-with-health-scoring"), posts.indexOf("onboarding-checklist-for-smb-saas"));
  assert.doesNotMatch(post, /pulling data from your product analytics|We run basic sentiment|We measure daily active/);
  assert.match(post, /not part of the score yet/);
});

test("plan links carry the billing interval", () => {
  assert.match(read("app/components/Pricing.tsx"), /&billing=\$\{interval\}/);
});

test("pages without their own social card use one that exists", () => {
  for (const page of ["about", "contractors", "field-service", "agencies", "partners", "affiliate"]) {
    assert.doesNotMatch(read(`app/${page}/page.tsx`), new RegExp(`ogImage\\("${page}"\\)`), page);
  }
});

test("the sitemap lists /resources", () => {
  assert.match(read("app/sitemap.ts"), /"\/resources"/);
});

const postText = (slug) => {
  const posts = read("app/blog/content.ts");
  const start = posts.indexOf(`slug: "${slug}"`);
  const next = posts.indexOf('slug: "', start + 7);
  return posts.slice(start, next === -1 ? posts.length : next);
};

test("the automation post claims no churn model or text analysis", () => {
  const post = postText("ai-powered-customer-success");
  assert.doesNotMatch(post, /churn prediction model runs daily|uses NLP to process|generates personalized action plans|similar accounts\."|auto-send emails on behalf/);
  assert.match(post, /not part of the score yet/);
});

test("the metrics post does not promise NRR, DAU or runway", () => {
  const post = postText("metrics-bootstrapped-founders");
  assert.doesNotMatch(post, /surfaces these metrics|computes NRR|tracks DAU patterns|shows you cash runway/);
});

test("the onboarding post does not advertise an onboarding module", () => {
  const post = postText("onboarding-checklist-for-smb-saas");
  assert.doesNotMatch(post, /guided onboarding module was built|We show a progress bar|We send a "Week 3 Tips"/);
  assert.match(post, /does not include a guided customer onboarding module/);
});

// Remove with the revert once the saved-report fix is live and checked.
// check-built-claims.mjs checks the assembled pages; this catches the sources early.
test("no source offers the WH-347 report", () => {
  for (const file of [
    "app/HomeClient.tsx", "app/components/BreathingPanel.tsx", "app/components/WhoItsFor.tsx",
    "app/contractors/page.tsx", "app/unions/page.tsx", "app/pricing/PricingClient.tsx",
    "app/partners/page.tsx", "app/integrations/page.tsx", "app/layout.tsx",
    "app/changelog/changelog.json", "public/llms.txt", "video/src/HowItWorks.tsx",
  ]) {
    const joined = read(file).replace(/["']\s*\+\s*["']/g, "");
    assert.doesNotMatch(joined, /WH-?347|certified payroll|LCPtracker export/i, file);
  }
});
