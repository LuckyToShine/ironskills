---
name: jj-vault
description: "Safe Jujutsu (jj) version control for Obsidian vaults: colocated setup, ignore rules, snapshots, undo, note conflicts and reviewed pushes. Use when a vault or Markdown notes folder is tracked with jj, when the user wants to put an Obsidian vault under jj, recover a note from the jj operation log, or fix jj conflicts in notes. Do not use for plain git vaults without jj, jj in source code repos, writing or reorganizing note content, or configuring Obsidian Sync, iCloud or Syncthing."
license: MIT
---

# jj for vaults

Almost every `jj` command, including `jj status`, first snapshots the working copy into the current commit `@`. New files are tracked automatically. There is no staging step, so a secret or a cache file can enter history through a status check. Set up ignores before the first `jj` command.

## Inspect first

```bash
cd "$VAULT"
ls -d .jj .git .obsidian .gitignore 2>/dev/null
jj --ignore-working-copy status
jj --at-op=@ --ignore-working-copy op log -n 10
```

`--ignore-working-copy` skips the snapshot, so these show the last recorded state and miss newer edits. When a snapshot is acceptable, use `jj status`, `jj diff --stat` and `jj log -n 10`.

If the user has Obsidian open, unsaved or synced edits can land between your commands. Ask them to close it before restores, undo or conflict work.

## Set up a vault

1. Make sure a separate backup exists.
2. Write `.gitignore` first (jj reads it, there is no `.jjignore`):

```gitignore
.obsidian/workspace*.json
.obsidian/cache
.trash/
.DS_Store
```

3. Check plugin settings for credentials. Files like `.obsidian/plugins/*/data.json` can hold API keys. List suspect files by name without printing values, and ignore them.
4. Initialize. This also works when the vault already has a `.git`:

```bash
jj git init --colocate
jj status
```

Colocation is the default in current versions. The flag matters when `git.colocate` is set to false.

5. Read the file list in `jj status` with the user before `jj commit -m "Start vault history"`.

New files above 1 MiB are refused by default (`snapshot.max-new-file-size`). Decide per attachment type whether to ignore them or raise the limit.

If a file was tracked before it was ignored, add the ignore rule, then:

```bash
jj file untrack '.obsidian/workspace*.json'
```

The file stays on disk. Older commits still contain it, so a leaked key must be rotated.

## Daily work

```bash
jj diff --stat
jj commit -m "Add meeting notes"
```

To commit only some notes, pass paths: `jj commit -m "Update index" 'Index.md'`. Shell-quote paths with spaces. Names with parentheses or operators need inner quotes too: `jj diff '"Plan (draft).md"'`.

In a colocated vault, use `git` for reading only. jj leaves git in detached HEAD, which is normal. Turn off auto-commit and auto-push in any Obsidian git plugin, because it would write to the same repo.

## Recover

Choose the narrowest option.

| Need | Command |
| --- | --- |
| One note as it was in a revision | `jj restore --from REV 'path/note.md'` |
| Drop uncommitted edits to one note | `jj restore 'path/note.md'` |
| Reverse the last operation | `jj undo`, and `jj redo` to go back |
| Return the whole repo to a past operation | `jj op restore OP_ID` |

Before `jj undo` or `jj op restore`:

```bash
jj op log -n 15
jj op show -p
jj --at-op=OP_ID log
```

A snapshot of note edits is an operation of its own. If the user has typed since the last command, `jj undo` can take back those edits instead of the action they meant. Read the top entry of the op log and get approval. Both commands change files on disk across the vault. Neither changes the remote, and undoing a push often leaves conflicted bookmarks.

## Conflicts in notes

jj records conflicts in commits, so a rebase can succeed and leave a conflicted note.

```bash
jj log -r 'conflicts()'
jj resolve --list
```

1. For a conflicted commit other than `@`, run `jj new REV`.
2. Edit the note and remove the markers. The default style marks a diff with `%%%%%%%` and a full side with `+++++++`, so do not treat it as a git conflict. For notes, keeping both passages is usually right. Ask when they contradict each other.
3. Check frontmatter by hand: duplicate keys break properties.
4. Review with `jj diff`, then `jj squash` to move the fix into the conflicted commit.

`jj resolve --tool :ours 'note.md'` or `:theirs` takes one whole side. Use it only after viewing both.

## Sync apps

Avoid syncing `.jj` and `.git` through Dropbox, iCloud, Syncthing or similar. The jj docs warn that repository corruption is possible with the git backend. Exclude both folders and move history between devices with a git remote. If the app cannot exclude them, keep jj on one device. Files named like `note (conflicted copy).md` or `*.sync-conflict-*` come from the sync app and need a manual merge.

## Push only on request

Never push as part of a commit, setup or cleanup.

```bash
jj git remote list
jj git fetch
jj bookmark list --all-remotes
jj log -r 'remote_bookmarks()..@'
jj bookmark set main -r @-
jj git push --bookmark main --dry-run
```

`jj commit` leaves an empty `@` and does not move bookmarks, hence `-r @-`. Show the dry run, confirm the remote is private if the notes are, and wait for approval before repeating the last command without `--dry-run`.

If jj reports a stale working copy, run `jj workspace update-stale`.
