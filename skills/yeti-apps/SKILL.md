---
name: yeti-apps
description: "Works on the five Yeti Linux desktop tools: yetiwelcome and yetinanny (Rust and Slint), and yetistick, yetiwebapps and yetireport (Python and GTK, forked from Linux Mint). Covers their Nix packaging, Spanish-first translations, tests, lab machine limits and how to port fixes from Mint. Use when changing, building, translating, packaging or debugging any of those repos, or adding one to a Yeti Linux configuration. Do not use for the Yeti Linux website, building the Yeti Linux ISO, the original Linux Mint tools, or other Slint, GTK or NixOS projects."
license: MIT
---

# Yeti apps

Five tools for school lab computers running Yeti Linux, which is NixOS with KDE Plasma 6. Each has its own repo under `https://github.com/LuckyToShine/`.

| Repo | Purpose | Built with | Based on |
| --- | --- | --- | --- |
| `yetiwelcome` | Welcome window at login | Rust, Slint | mintwelcome (rewrite) |
| `yetinanny` | Blocks domains through `/etc/hosts` | Rust, Slint | mintnanny 1.6.2 (rewrite) |
| `yetistick` | Writes ISOs, formats and verifies USB sticks | Python, GTK 3 | mintstick 1.7.1 (fork) |
| `yetiwebapps` | Turns websites into menu apps | Python, GTK 3 | Web App Manager 1.4.9 (fork) |
| `yetireport` | Hardware details and crash reports | Python, GTK 3 | mintreport 1.6.9 (fork) |

Read the repo's README first. It lists the behaviour and, for most of them, what changed from Mint.

## Lab machines

- `/home` for `student` is `tmpfs`. Anything saved there is gone after shutdown, including autostart flags and web apps.
- `itadmin` is in the `wheel` group. Students are not, so anything that changes the system or erases a disk has to ask for an administrator password.
- Yeti is built with channels. A flake refuses `yetinanny/nixos-module.nix`, because it reads `/var/lib/yetinanny/blocked-domains` during evaluation.
- There is no `/usr/bin`, `dpkg` or `apt`. Find programs through `PATH`, and add what the app runs to `default.nix`.
- The Nix store is read-only, and files copied from it keep that mode. Make templates writable after copying.

## Build and test

```bash
nix-build          # result in ./result/bin/
nix-shell          # Rust repos: a shell where cargo build and cargo run work
```

`default.nix` picks its sources with `lib.fileset`. A new file outside the listed folders is missing from the build until you add it there.

For the Rust repos:

```bash
nix-shell --run 'cargo fmt --check && cargo clippy -- -D warnings && cargo test'
nix-shell --run 'cargo run -- --file /tmp/blocked-domains'   # yetinanny, with a test list
nix-shell --run 'cargo run -- --lang en'                     # yetiwelcome in English
```

The Python repos have no test suite. Run the built program in both languages:

```bash
./result/bin/yetireport --crashes
LANGUAGE=en ./result/bin/yetiwebapps
```

yetistick can erase a disk. Never write or format a device to test a change unless the user names the exact device, and show them `lsblk -o NAME,SIZE,MODEL,TRAN,MOUNTPOINTS` first. Its polkit actions load only when the package is in `environment.systemPackages`, so `./result/bin/yetistick` alone cannot test the password prompt.

## Text and translations

Every app opens in Spanish, whatever the system language. The source language differs:

- yetiwelcome and yetinanny: Spanish is written in `ui/<app>.slint` inside `@tr("...")`, and English goes in `lang/en/LC_MESSAGES/<app>.po`. A test fails if a string has no English entry or the `.po` has one nobody uses.
- yetistick and yetireport: English is in the code. Run `./makepot`, then `msgmerge -U po/es.po <app>.pot`, and fill in the Spanish.
- yetiwebapps: English is in the code, and upstream's translations stay in `po/`. Keep the gettext domain, GSettings id and icon name (`webapp-manager`, `org.x.webapp-manager`), or those translations stop loading.

Do not leave a string in one language. Check for `fuzzy` entries after `msgmerge`, because `msgfmt` skips them and the English text shows up.

## yetinanny and /etc/hosts

The app edits `/var/lib/yetinanny/blocked-domains`. `nixos-module.nix` turns each line into `0.0.0.0` and `::` entries at the next `doas nixos-rebuild switch`. NixOS generates `/etc/hosts`, so do not write to it from the app. Domain rules are in `src/blocklist.rs` with their tests, and the module repeats a stricter check. Change both when you change what counts as a valid name.

## Port a fix from Linux Mint

Compare against the upstream version in the table, apply the change by hand, and leave out code for apt, Cinnamon, Timeshift or Mint's servers. In new code, run commands as argument lists, without `os.system` or a shell string. Keep the original credits and licence files. All five are GPL, and yetistick's original code is GPL-2.0-or-later in `COPYING`.

## Before you finish

Report whether `nix-build` passed, which languages you opened, and what still needs a real lab computer. Version numbers appear in both `Cargo.toml` and `default.nix` in the Rust repos, so change them together. If the user sees a difference on screen, the tool's page on the Yeti Linux website may need an update too.
