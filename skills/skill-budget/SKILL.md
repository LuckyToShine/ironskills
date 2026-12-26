---
name: skill-budget
description: "Writes and trims SKILL.md files to a token budget, with sharp trigger descriptions and progressive disclosure into reference files. Use when the user is creating an agent skill, says a SKILL.md is too long or costs too many tokens, or has a skill that fires at the wrong time or never fires. Do not use for shortening ordinary prose or READMEs, compressing CLAUDE.md or memory files, writing one-off prompts, running skill evals, or installing skills."
license: MIT
---

# Skill budget

A skill costs tokens at three points:

1. The name and description load in every session, for every installed skill.
2. The body loads each time the skill fires and stays in context.
3. Files in `references/`, `scripts/` and `assets/` cost nothing until the agent opens them. A script that is run costs only its output.

## Budgets

| Item | Target | Hard limit |
| --- | --- | --- |
| `name` | 1 to 3 words | 64 characters, equal to the folder name |
| `description` | 300 to 600 characters | 1024 characters |
| Body | 60 to 110 lines | 140 lines, 2000 tokens |
| Reference file | one topic | split when only half is needed at a time |

The Agent Skills specification sets the name and description limits, and recommends a body under 500 lines and 5000 tokens. The tighter body limits here are a house rule. Go over them only when every run needs the extra text.

Measure (characters divided by 4 is a rough estimate for English; code and other scripts cost more):

```bash
f=path/to/SKILL.md
awk 'END {print NR " lines"}' "$f"
echo "$(( $(wc -m < "$f") / 4 )) estimated tokens"
awk '/^description:/ {print length($0) - 13 " description characters"; exit}' "$f"
```

## Write the description first

The agent picks a skill from the description alone. A "when to use" section in the body is read too late to help. Include, in this order:

1. What the skill does, with the nouns a user would type: tool names, file types, error text.
2. "Use when" plus concrete situations, including ones where the user does not name the tool.
3. "Do not use for" plus the neighbouring tasks most likely to be confused with it.

Weak: `Helps with PDFs.`

Better: `Fills and flattens PDF forms with pypdf. Use when the user has a PDF with form fields to complete or lock. Do not use for extracting text, merging PDFs, or creating a PDF from scratch.`

Test it with three requests that should fire and three near misses that should not. If a near miss fires, name that task in the exclusions. If a real request does not, add the user's wording.

Keep the frontmatter on single lines. Quote a description that contains a colon followed by a space, or YAML parsing fails and the skill may not load.

## Cut the body

Delete a line if the agent would do the same thing without it. Usual candidates:

- Definitions and background the model already knows, such as what git or JSON is.
- Introductions, summaries, and a "when to use" section that repeats the description.
- Advice with no test, such as "follow best practices" or "be careful".
- A second example that teaches nothing new.
- Install guides, changelogs and credits. Put them in the README.
- Alternatives. Give one default and the condition for leaving it.

Keep what the model gets wrong or cannot know:

- Exact commands and flags that were run or checked against current docs.
- The order of steps, where order affects safety.
- Decision rules with a threshold: "over 1 MiB, ask".
- Failure modes, each with the symptom and the fix.
- Points where the agent must stop for approval.
- The output format, if someone depends on it.

Trim words before facts. Never drop a "not", "only" or "unless" to save tokens.

## Move detail out

Move a section when only some runs need it, and say when to open it:

```markdown
For scanned PDFs, read references/ocr.md first.
```

- Without a condition, the agent either always opens the file or never does.
- Link every reference straight from `SKILL.md`. Chains from one reference to another get missed.
- Turn a long deterministic procedure into a script and document its arguments, output and exit codes.
- Keep a safety rule in the body even when its details move out.
- If a skill covers two jobs with different triggers, split it into two skills.

## Trim an existing skill

1. Measure and record the starting numbers.
2. List every command, threshold, warning and approval point. This is the keep list.
3. Fix the description, then cut, then move detail out.
4. Compare against the keep list. Restore anything that vanished by accident, and tell the user about anything removed on purpose.
5. Run each changed command, or mark it untested.
6. Measure again and report lines and tokens before and after.

Ask before overwriting a skill the user did not write. An update from its source may replace the edits.
