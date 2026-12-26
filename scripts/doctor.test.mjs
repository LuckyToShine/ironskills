import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("doctor.mjs", import.meta.url));
const SKILL = `---
name: demo
description: "Checks things: fast. Use when testing. Do not use for real work."
license: MIT
---

# Demo

Read [the guide](references/guide.md#start), [the folder](references/) or [the web](https://example.com).
Code such as \`[x](missing.md)\` is not a link.

\`\`\`md
[x](missing.md)
\`\`\`
`;
const evalData = (positives = 10) => JSON.stringify({
  skill: "demo",
  cases: Array.from({ length: 20 }, (_, i) => ({ id: i + 1, prompt: `prompt ${i + 1}`, should_trigger: i < positives })),
});

// files: path to content, null to leave a default file out. links: path to symlink target.
async function doctor(t, { files = {}, links = {} } = {}) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "doctor-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const all = { "skills/demo/SKILL.md": SKILL, "skills/demo/references/guide.md": "# Guide\n\n[Back](../SKILL.md)\n", "evals/demo.json": evalData(), ...files };
  for (const [file, content] of Object.entries(all)) {
    if (content === null) continue;
    await fs.mkdir(path.dirname(path.join(root, file)), { recursive: true });
    await fs.writeFile(path.join(root, file), content);
  }
  for (const [file, target] of Object.entries(links)) await fs.symlink(target, path.join(root, file));
  return spawnSync(process.execPath, [script, root], { encoding: "utf8" });
}

test("passes a clean skill with one line", async (t) => {
  const result = await doctor(t);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /^ok   demo: \d+ lines, ~\d+ tokens\n$/);
});

test("ignores files the release workflow leaves out", async (t) => {
  const result = await doctor(t, { files: { "skills/demo/tests/run.log": "x", "skills/demo/.cache": "x", "skills/demo/a.pyc": "x" } });
  assert.equal(result.status, 0, result.stdout + result.stderr);
});

const withLink = (target) => ({ files: { "skills/demo/SKILL.md": `${SKILL}\n[x](${target})\n` } });
const bad = {
  "bad frontmatter": [{ files: { "skills/demo/SKILL.md": SKILL.replace("MIT", "GPL-3.0") } }, /license is not MIT/],
  "a name that differs from the folder": [{ files: { "skills/demo/SKILL.md": SKILL.replace("name: demo", "name: other") } }, /does not match folder/],
  "too many tokens": [{ files: { "skills/demo/SKILL.md": SKILL + "x".repeat(8000) } }, /max 2000/],
  "a missing SKILL.md": [{ files: { "skills/demo/SKILL.md": null } }, /SKILL\.md: missing/],
  "a missing eval": [{ files: { "evals/demo.json": null } }, /evals\/demo\.json: missing/],
  "an eval without negatives": [{ files: { "evals/demo.json": evalData(20) } }, /0 negative cases/],
  "an eval without positives": [{ files: { "evals/demo.json": evalData(0) } }, /0 positive cases/],
  "a symlinked file": [{ links: { "skills/demo/extra.md": "SKILL.md" } }, /extra\.md is a symlink/],
  "junk": [{ files: { "skills/demo/SKILL.md.bak": "x" } }, /SKILL\.md\.bak is junk/],
  "a broken link": [withLink("references/gone.md"), /links to references\/gone\.md/],
  "a broken reference link": [{ files: { "skills/demo/SKILL.md": `${SKILL}\n[x]: gone.md\n` } }, /links to gone\.md/],
  "a link out of the skill": [withLink("../../evals/demo.json"), /links to \.\.\/\.\.\/evals/],
  "a link to an excluded file": [
    { files: { ...withLink("tests/a.md").files, "skills/demo/tests/a.md": "x" } },
    /links to tests\/a\.md/,
  ],
};
for (const [label, [fixture, expected]] of Object.entries(bad)) {
  test(`fails on ${label}`, async (t) => {
    const result = await doctor(t, fixture);
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stdout, /^FAIL demo: .*\n$/);
    assert.match(result.stdout, expected);
  });
}

test("fails on an eval without a skill", async (t) => {
  const result = await doctor(t, { files: { "evals/ghost.json": "{}" } });
  assert.equal(result.status, 1);
  assert.match(result.stdout, /^ok   demo:.*\nFAIL repo: evals\/ghost\.json: no matching skill\n$/);
});

test("fails on a symlinked skill folder", async (t) => {
  const result = await doctor(t, { links: { "skills/alias": "demo" } });
  assert.equal(result.status, 1);
  assert.match(result.stdout, /FAIL alias: skills\/alias is a symlink/);
});
