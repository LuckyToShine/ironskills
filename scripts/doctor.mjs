import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { lint } from "./lint-skills.mjs";

const root = path.resolve(process.argv[2] ?? fileURLToPath(new URL("..", import.meta.url)));
const JUNK = /~$|\.(bak|orig|rej|swp|tmp|log|zip|skill)$|(^|\/)(__MACOSX\/|Thumbs\.db$|desktop\.ini$)/i;

// The workflow owns the exclude list. In zip patterns, * also matches slashes.
const workflow = fs.readFileSync(new URL("../.github/workflows/release.yml", import.meta.url), "utf8");
const excludes = [...(/zip -rDX[\s\S]*?\bdone\b/.exec(workflow)?.[0] ?? "").matchAll(/'([^']+)'/g)]
  .map(([, glob]) => new RegExp(`^${glob.split("*").map(RegExp.escape).join(".*")}$`));
if (!excludes.length) throw new Error("no zip exclude patterns found in release.yml");

function links(text) {
  const prose = text.replace(/^[ \t]*(```+|~~~+)[\s\S]*?^[ \t]*\1/gm, "").replace(/`[^`\n]*`/g, "");
  return [...prose.matchAll(/\]\(\s*<?([^)\s>]+)|^ {0,3}\[[^\]]+\]:\s*<?([^\s>]+)/gm)]
    .map((match) => match[1] ?? match[2])
    .filter((target) => !/^([a-z][a-z\d+.-]*:|#|\/\/)/i.test(target));
}

function checkPackage(skill) {
  const errors = [];
  const base = path.join(root, "skills");
  const files = fs.readdirSync(path.join(base, skill), { recursive: true, withFileTypes: true })
    .filter((entry) => !entry.isDirectory())
    .map((entry) => ({ entry, name: path.relative(base, path.join(entry.parentPath, entry.name)) }))
    .filter(({ name }) => !excludes.some((pattern) => pattern.test(name)));
  const names = files.map(({ name }) => name);
  for (const { entry, name } of files) {
    if (entry.isSymbolicLink()) {
      errors.push(`${name} is a symlink`);
      continue;
    }
    if (JUNK.test(name)) errors.push(`${name} is junk`);
    if (!name.endsWith(".md")) continue;
    for (const link of links(fs.readFileSync(path.join(base, name), "utf8"))) {
      let target = link.replace(/[?#].*$/, "");
      try {
        target = decodeURIComponent(target);
      } catch {
        // A malformed escape is looked up as written.
      }
      target = path.join(path.dirname(name), target).replace(/\/$/, "");
      if (!names.some((file) => file === target || file.startsWith(`${target}/`))) {
        errors.push(`${name} links to ${link}, which is not in the zip`);
      }
    }
  }
  return errors;
}

const { skills, summaries, errors } = lint(root);
let failed = false;
const report = (label, problems, summary) => {
  if (problems.length) failed = true;
  console.log(problems.length ? `FAIL ${label}: ${problems.join("; ").replace(/\s+/g, " ")}` : `ok   ${summary}`);
};

const rest = new Set(errors);
skills.forEach((skill, i) => {
  const own = errors.filter((e) => e.startsWith(`skills/${skill}/`) || e.startsWith(`evals/${skill}.json:`));
  own.forEach((e) => rest.delete(e));
  report(skill, [...own, ...checkPackage(skill)], summaries[i]);
});
// The linter skips a symlinked skill folder, but the workflow's */SKILL.md glob would zip it.
if (fs.existsSync(path.join(root, "skills"))) {
  for (const entry of fs.readdirSync(path.join(root, "skills"), { withFileTypes: true })) {
    if (entry.isSymbolicLink()) report(entry.name, [`skills/${entry.name} is a symlink`]);
  }
}
for (const error of rest) report("repo", [error]);
if (failed) process.exitCode = 1;
