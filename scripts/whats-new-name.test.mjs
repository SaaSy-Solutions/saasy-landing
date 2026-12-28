import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { publishedEntries, whatsNewName } from "../app/changelog/whatsNewName.mjs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const { entries } = JSON.parse(read("app/changelog/changelog.json"));
const draft = { version: "DRAFT-test", curated: false, items: [] };

test("drafts are not shown and do not change the clip's name", () => {
  assert.deepEqual(publishedEntries([draft, ...entries]), publishedEntries(entries));
  assert.equal(whatsNewName([draft, ...entries]), whatsNewName(entries));
  assert.doesNotMatch(whatsNewName([draft, ...entries]), /DRAFT/);
});

test("render-whatsnew.yml computes the same name as the page", () => {
  const workflow = read(".github/workflows/render-whatsnew.yml");
  const command = workflow.match(/NAME=\$\((node[\s\S]*?')\)\n/)?.[1];
  assert.ok(command, "name step not found in render-whatsnew.yml");
  const name = execFileSync("bash", ["-c", command], {
    cwd: new URL("../video/", import.meta.url),
    encoding: "utf8",
  });
  assert.equal(name, whatsNewName(entries));
  assert.match(read("app/changelog/page.tsx"), /whatsNewName\(changelogData\.entries\)/);
});

test("the clip's scenes come from published entries only", () => {
  assert.match(read("video/src/WhatsNew.tsx"), /publishedEntries\(changelog\.entries\)\.slice\(0, MAX_SCENES\)/);
});
