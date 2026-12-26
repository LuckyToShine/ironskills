import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const KEYS = ["name", "description", "license"];
let root;
let errors;
const fail = (file, message) => errors.push(`${file}: ${message}`);
const list = (dir) => {
  const full = path.join(root, dir);
  return fs.existsSync(full) ? fs.readdirSync(full, { withFileTypes: true }) : [];
};
const sameKeys = (value, keys) =>
  value !== null && typeof value === "object" && !Array.isArray(value) &&
  Object.keys(value).sort().join() === [...keys].sort().join();

function parseValue(raw) {
  if (raw.startsWith('"')) {
    try {
      return { value: JSON.parse(raw) };
    } catch {
      return { error: "invalid double-quoted value" };
    }
  }
  if (raw.startsWith("'")) {
    return /^'(?:[^']|'')*'$/.test(raw)
      ? { value: raw.slice(1, -1).replaceAll("''", "'") }
      : { error: "invalid single-quoted value" };
  }
  if (/:(\s|$)|\s#/.test(raw)) return { error: 'unquoted value contains ": " or " #"; quote it' };
  if (/^[[\]{},>|*&!%@`#]/.test(raw)) return { error: `unquoted value starts with "${raw[0]}"; use a quoted single line` };
  return { value: raw };
}

function lintSkill(folder) {
  const file = `skills/${folder}/SKILL.md`;
  const full = path.join(root, file);
  if (!fs.existsSync(full)) {
    fail(file, "missing");
    return;
  }
  const text = fs.readFileSync(full, "utf8").replaceAll("\r\n", "\n");
  const lines = text.replace(/\n$/, "").split("\n");
  const tokens = Math.ceil(text.length / 4);
  if (lines.length >= 140) fail(file, `${lines.length} lines, must be under 140`);
  if (tokens > 2000) fail(file, `about ${tokens} tokens, max 2000`);
  lines.forEach((line, i) => {
    if (/[\u2013\u2014]/.test(line)) fail(file, `line ${i + 1} contains an en or em dash`);
  });
  const summary = `${folder}: ${lines.length} lines, ~${tokens} tokens`;

  const end = lines.indexOf("---", 1);
  if (lines[0] !== "---" || end === -1) {
    fail(file, "frontmatter missing or not closed");
    return summary;
  }
  const meta = new Map();
  for (const line of lines.slice(1, end)) {
    const match = /^([\w-]+):(?:\s+(.*))?$/.exec(line);
    if (!match) {
      fail(file, `frontmatter line is not a single-line "key: value": ${line}`);
      continue;
    }
    const key = match[1];
    if (!KEYS.includes(key)) fail(file, `unknown frontmatter key "${key}"`);
    if (meta.has(key)) fail(file, `duplicate frontmatter key "${key}"`);
    const { value, error } = parseValue((match[2] ?? "").trim());
    if (error) fail(file, `${key}: ${error}`);
    meta.set(key, value);
  }
  for (const key of KEYS) if (!meta.has(key)) fail(file, `missing frontmatter key "${key}"`);

  // undefined means missing or unparsable, which is already reported.
  const name = meta.get("name");
  if (name !== undefined) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) fail(file, "name is not kebab-case");
    if (name.length > 64) fail(file, "name is longer than 64 characters");
    if (name !== folder) fail(file, `name "${name}" does not match folder "${folder}"`);
  }
  const description = meta.get("description");
  if (description !== undefined) {
    if (!description.trim()) fail(file, "description is empty");
    if (description.length > 1024) fail(file, `description is ${description.length} characters, max 1024`);
    if (/[<>]/.test(description)) fail(file, "description contains an angle bracket");
    for (const phrase of ["Use when", "Do not use"]) {
      if (!description.includes(phrase)) fail(file, `description lacks "${phrase}"`);
    }
  }
  const license = meta.get("license");
  if (license !== undefined && license !== "MIT") fail(file, "license is not MIT");
  return summary;
}

function lintEval(name) {
  const file = `evals/${name}.json`;
  const full = path.join(root, file);
  if (!fs.existsSync(full)) return fail(file, "missing");
  let data;
  try {
    data = JSON.parse(fs.readFileSync(full, "utf8"));
  } catch (error) {
    return fail(file, `invalid JSON: ${error.message}`);
  }
  if (!sameKeys(data, ["skill", "cases"]) || !Array.isArray(data.cases)) {
    return fail(file, 'must be exactly {"skill", "cases": [...]}');
  }
  if (data.skill !== name) fail(file, `skill must be "${name}"`);
  const { cases } = data;
  if (cases.length < 20) fail(file, `${cases.length} cases, must be at least 20`);
  const prompts = new Set();
  let positives = 0;
  cases.forEach((item, i) => {
    const label = `case ${i + 1}`;
    if (!sameKeys(item, ["id", "prompt", "should_trigger"])) {
      return fail(file, `${label} must have exactly id, prompt, should_trigger`);
    }
    if (item.id !== i + 1) fail(file, `${label} has id ${JSON.stringify(item.id)}`);
    if (typeof item.should_trigger !== "boolean") fail(file, `${label} should_trigger is not a boolean`);
    if (item.should_trigger === true) positives++;
    if (typeof item.prompt !== "string" || !item.prompt.trim()) return fail(file, `${label} prompt is empty or not a string`);
    if (prompts.has(item.prompt.trim())) fail(file, `${label} repeats a prompt`);
    prompts.add(item.prompt.trim());
  });
  const negatives = cases.filter((item) => item?.should_trigger === false).length;
  if (positives < 10) fail(file, `${positives} positive cases, must be at least 10`);
  if (negatives < 10) fail(file, `${negatives} negative cases, must be at least 10`);
}

export function lint(dir) {
  root = path.resolve(dir);
  errors = [];
  const skills = list("skills").filter((e) => e.isDirectory() && !e.name.startsWith(".")).map((e) => e.name).sort();
  const summaries = skills.map(lintSkill);
  skills.forEach(lintEval);
  if (!skills.length) fail("skills", "no skills found");
  for (const { name } of list("evals")) {
    if (name.endsWith(".json") && !skills.includes(name.slice(0, -5))) fail(`evals/${name}`, "no matching skill");
  }
  return { skills, summaries, errors };
}

// import.meta.main is undefined before Node 24.2, which would make the CLI pass silently.
if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { summaries, errors } = lint(process.argv[2] ?? fileURLToPath(new URL("..", import.meta.url)));
  if (errors.length) {
    console.error(errors.join("\n"));
    process.exitCode = 1;
  } else {
    console.log(summaries.join("\n"));
  }
}
