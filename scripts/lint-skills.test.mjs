import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("lint-skills.mjs", import.meta.url));
const SKILL = `---
name: demo
description: "Checks things: fast. Use when testing. Do not use for real work."
license: MIT
---

# Demo
`;
const evalData = () => ({
  skill: "demo",
  cases: Array.from({ length: 20 }, (_, i) => ({ id: i + 1, prompt: `prompt ${i + 1}`, should_trigger: i < 10 })),
});

async function lint(t, { skill = SKILL, evals = evalData(), extra } = {}) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "lint-skills-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  await fs.mkdir(path.join(root, "evals"));
  if (skill !== null) {
    await fs.mkdir(path.join(root, "skills/demo"), { recursive: true });
    await fs.writeFile(path.join(root, "skills/demo/SKILL.md"), skill);
  }
  if (evals) await fs.writeFile(path.join(root, "evals/demo.json"), JSON.stringify(evals));
  if (extra) await fs.writeFile(path.join(root, extra), "{}");
  return spawnSync(process.execPath, [script, root], { encoding: "utf8" });
}

for (const [label, skill] of [["LF", SKILL], ["CRLF", SKILL.replaceAll("\n", "\r\n")]]) {
  test(`accepts a valid skill with ${label} endings`, async (t) => {
    const result = await lint(t, { skill });
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /^demo: 7 lines, ~\d+ tokens\n$/);
  });
}

const edit = (from, to) => ({ skill: SKILL.replace(from, to) });
const editEval = (change) => {
  const evals = evalData();
  change(evals.cases);
  return { evals };
};
test("accepts extra negative cases", async (t) => {
  const result = await lint(t, editEval((c) => c.push({ id: 21, prompt: "prompt 21", should_trigger: false })));
  assert.equal(result.status, 0, result.stderr);
});

const bad = {
  "no skills": [{ skill: null, evals: null }, /no skills found/],
  "unclosed frontmatter": [edit("MIT\n---", "MIT"), /not closed/],
  "unknown key": [edit("license: MIT", "license: MIT\nversion: 1"), /unknown frontmatter key "version"/],
  "unquoted colon": [edit(/"/g, ""), /unquoted value contains/],
  "unquoted comment": [edit(/".*"/, "Use when testing #1. Do not use."), /unquoted value contains/],
  "block scalar": [edit(/".*"/, ">\n  Use when folded. Do not use."), /not a single-line/],
  "name mismatch": [edit("name: demo", "name: other"), /does not match folder/],
  "angle bracket": [edit("things", "<things>"), /angle bracket/],
  "missing trigger phrase": [edit("Use when", "For"), /lacks "Use when"/],
  "wrong license": [edit("MIT", "GPL-3.0"), /license is not MIT/],
  "em dash": [edit("# Demo", "# Demo \u2014 x"), /line 7 contains an en or em dash/],
  "140 lines": [{ skill: SKILL + "x\n".repeat(133) }, /140 lines/],
  "too many tokens": [{ skill: SKILL + "x".repeat(8000) }, /max 2000/],
  "missing eval": [{ evals: null }, /evals\/demo\.json: missing/],
  "orphan eval": [{ extra: "evals/ghost.json" }, /evals\/ghost\.json: no matching skill/],
  "19 cases": [editEval((c) => c.pop()), /19 cases/],
  "too few positives": [editEval((c) => { c[0].should_trigger = false; }), /9 positive cases/],
  "too few negatives": [editEval((c) => { c[10].should_trigger = true; }), /9 negative cases/],
  "duplicate prompt": [editEval((c) => { c[1].prompt = c[0].prompt; }), /case 2 repeats a prompt/],
  "wrong id": [editEval((c) => { c[4].id = 9; }), /case 5 has id 9/],
};
for (const [label, [fixture, expected]] of Object.entries(bad)) {
  test(`rejects ${label}`, async (t) => {
    const result = await lint(t, fixture);
    assert.equal(result.status, 1);
    assert.match(result.stderr, expected);
  });
}
