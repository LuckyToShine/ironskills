---
name: termsh-sync
description: "Audits and runs the termsh CLI, which syncs a skills.txt manifest of agent skills from a NixOS PC to Termux. Use when the user mentions termsh, termsh copy, termsh paste, skills.txt drift between PC and phone, skills missing on Termux after a sync, or a bad interpreter error from termsh. Do not use for installing one skill by hand, writing or editing a SKILL.md, general NixOS or Home Manager changes, the termux-clip.sh video setup, or syncing files other than agent skills."
license: MIT
---

# termsh sync

termsh has two subcommands and no dry run, list or help flag:

- `termsh copy` (PC) stages `skills.txt` and `termsh`, commits, and pushes.
- `termsh paste` (phone) pulls the repo and installs every manifest entry into the global skill folders.

Audit first, show the user the result, and run `copy` or `paste` only after they agree. Every invocation, even one with a wrong argument, first copies `$REPO/termsh` over `~/.local/bin/termsh` if the two differ, so do not run it to see usage.

```bash
REPO="${TERMSH_DIR:-$HOME/termsh}"
```

## Manifest format

One entry per line, `repo_url|skill_subpath|extra`. Lines starting with `#` and blank lines are skipped.

- `skill_subpath` is a glob such as `skills/*`, or `.` for a repo that is itself one skill.
- `extra` is empty, `agents:DIR`, `commands:DIR` or `agents_root`. These copy `.md` files into `~/.claude/agents` or `~/.claude/commands`. Any other value is ignored silently.

Check the shape:

```bash
awk -F'|' '!NF || /^#/ {next}
  NF!=3 {print NR": expected 3 fields, got "NF; next}
  $1 !~ /^https:\/\// {print NR": check the URL: "$1}
  $2=="" {print NR": empty subpath"}
  $3!="" && $3!="agents_root" && $3 !~ /^(agents|commands):./ {print NR": unknown extra: "$3}' "$REPO/skills.txt"
```

No output means the manifest is well formed.

## Before copy (PC)

```bash
git -C "$REPO" status --short
git -C "$REPO" show HEAD:skills.txt | diff - "$REPO/skills.txt"
git -C "$REPO" diff HEAD -- termsh
git -C "$REPO" diff --cached --name-only
git -C "$REPO" log --oneline '@{u}..HEAD'
```

- The commit includes everything already staged. If the staged list has files other than `skills.txt` and `termsh`, stop and ask.
- `copy` pushes to the tracked remote. Name the remote and branch when asking for approval.
- Home Manager writes `skills.txt` as a symlink into the Nix store. `copy` replaces it with a regular file. If the next rebuild says the file is in the way, move it aside and rebuild.
- Edit the manifest in the Nix config, rebuild, then audit again. Edits to the generated file are lost.

Then run `termsh copy`.

## Before paste (phone)

`git fetch` updates remote-tracking refs only:

```bash
for c in git node npx; do command -v "$c" >/dev/null || echo "missing: $c"; done
git -C "$REPO" status --short
git -C "$REPO" fetch
git -C "$REPO" diff 'HEAD..@{u}' -- skills.txt termsh
for d in ~/.claude/skills ~/.agents/skills ~/.gemini/config/skills; do
  echo "$(ls -1 "$d" 2>/dev/null | wc -l) $d"
done
```

Read any change to the `termsh` script itself, because `paste` installs and runs the new version. Treat a new manifest URL as new third-party code and name it to the user.

For each entry, `paste` runs `npx --yes skills add URL -g -y --skill '*' --agent claude-code antigravity --full-depth`. That requests every skill in the repo and ignores `skill_subpath`. If npx fails, it makes a shallow clone and uses the subpath. The fallback deletes and replaces any skill folder of the same name in all three roots, so back up local edits:

```bash
tar -czf "$HOME/skills-backup-$(date +%Y%m%d-%H%M%S).tar.gz" -C "$HOME" .claude/skills .agents/skills
```

Add `.gemini/config/skills`, `.claude/agents` and `.claude/commands` if they exist. Then run `termsh paste` and keep the output.

## Known failures

- `/usr/bin/env: bad interpreter` or "No such file or directory" on Termux: the shebang path does not exist there. Run `bash ~/.local/bin/termsh paste`.
- The same error halfway through `paste`: after pulling a new version of itself, termsh re-executes the installed file directly. The new version is already in place, so repeat the `bash` command.
- `git pull --ff-only` fails: the phone clone has diverged or has local edits. Show `git status` and `git log`. Do not reset without approval.
- "No changes to sync." after a failed push: the commit exists locally and `copy` will not retry it. If `@{u}..HEAD` lists it, offer `git -C "$REPO" push`.
- `paste` exits 0 although skills are missing: per-entry failures do not stop the run. Search the output for `Warning: failed to clone` and npx errors.
- A skill removed from the manifest is still installed: `paste` never uninstalls. List the leftovers and let the user choose what to delete.

## After paste

Rerun the folder counts and check that each skill the user expected has a `SKILL.md`. Report missing skills, clone warnings, and leftovers.
