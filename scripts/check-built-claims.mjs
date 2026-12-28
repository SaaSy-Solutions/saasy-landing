// Fails the build if the exported site still offers the WH-347 report. It reads
// the assembled output (pages, metadata, page data, llms.txt), so a sentence
// split across source strings is still found. Remove with the revert once the
// saved-report fix is live and checked.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.argv[2] ?? "out";
// Blog prose about the problem, not an offer.
const ALLOWED = ["Certified payroll that does not match the general ledger"];
const CLAIM = /.{0,60}(?:WH-?347|certified[ -]payroll|LCPtracker export).{0,40}/gi;

let checked = 0;
const found = [];
for (const name of readdirSync(root, { recursive: true })) {
  if (!/\.(html|txt|json|xml|csv)$/.test(name)) continue;
  if (!statSync(join(root, name)).isFile()) continue;
  checked++;
  let text = readFileSync(join(root, name), "utf8").replaceAll("<!-- -->", "");
  for (const allowed of ALLOWED) text = text.replaceAll(allowed, "");
  for (const match of text.match(CLAIM) ?? []) found.push(`${name}: ${match}`);
}
if (checked === 0 || found.length > 0) {
  console.error(checked === 0 ? `nothing to check in ${root}` : found.join("\n"));
  process.exit(1);
}
console.log(`no WH-347 offer in ${checked} built files`);
