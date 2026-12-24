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
