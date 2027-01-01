---
name: czyeru
description: "Works on czyeru (Crazy Erudite Patches), a Kotlin and Java patch bundle for Morphe covering TikTok, Simple Time Tracker, Tasks.org and other Android apps. Covers the repo layout, fingerprints, extensions, app version targets, local builds, commit types and the dev to main release flow. Use when writing, fixing or porting a czyeru patch, adding an app or app version, reading a failed czyeru build or release, or preparing a dev to main pull request. Do not use for other Morphe or ReVanced patch repos, installing Morphe or patching an APK as a user, general Android development, or reverse engineering unrelated to a czyeru patch."
license: MIT
---

# czyeru

Patches for [Morphe](https://morphe.software), in [LuckyToShine/czyeru](https://github.com/LuckyToShine/czyeru). The code is GPL-3.0; keep the header of any file that credits another project, and read `NOTICE` before you port code or use the Morphe name.

## Where things are

| Path | Holds |
| --- | --- |
| `patches/src/main/kotlin/app/czyeru/patches/<app>/` | Patches and their `Fingerprints.kt`, one folder per app |
| `patches/.../patches/shared/Constants.kt` | Package, file type and versions for every app except TikTok |
| `patches/.../patches/shared/compat/AppCompatibilities.kt` | The TikTok version lists, `tiktok()` and `tiktok48()` |
| `patches/src/main/kotlin/app/czyeru/util/` | Bytecode helpers, register search, `PatchContracts.kt` |
| `extensions/tiktok/` | Java that runs inside TikTok (`extensions/tiktok.mpe`) |
| `extensions/extension/` | Java for the other apps (`extensions/extension.mpe`) |
| `extensions/shared/library/` | Java both extensions can call |

## Write a patch

Read a small existing patch for the same app first. `patches/tasks/misc/whatsnew/` is a short one with its fingerprints beside it.

- Declare a `bytecodePatch` with `name`, `description` and `default`, then call `compatibleWith(...)` with the shared constant. The name and description appear in Morphe and `PATCHES.md`, so write them for someone using the app.
- Match on names that survive obfuscation: framework calls, strings, resource literals, unobfuscated classes. Put the version in a comment beside any resource id.
- Throw a `PatchException` that says what was not found. A patch that changes nothing without an error looks like a success. For a single expected match, use `singleOrPatchException`.
- When a patch scans every class, skip types that start with `Lapp/czyeru/`. Otherwise the extension's own calls get rerouted into themselves.
- Keep logic in the Java extension and inject one static call. Load it with `extendWith("extensions/extension.mpe")`. TikTok patches use `dependsOn(sharedExtensionPatch)` instead, plus `settingsPatch` if they add a switch.
- If you could not test on the real APK, write `[sin verificar]` in the comment and in `TESTING.md`, as the Wattpad and Mercado Libre patches do.

## Add an app version

1. Add the `AppTarget` in `Constants.kt`, or in `AppCompatibilities.kt` for TikTok.
2. Keep the older targets working. TikTok fingerprints are expected to resolve on every listed build, so where a member was renamed, the patch picks the name for the build it runs on.
3. `tiktok48()` is for patches ported from Hushfeed that were never checked on 47.x. Do not move one to `tiktok()` without testing it there.
4. Patch the APK with the built bundle and list any patch that fails. A successful Gradle build does not run fingerprints against an app.

## Build

Use JDK 21. Gradle downloads the Morphe plugin from GitHub Packages, which needs a GitHub login with `read:packages`:

```bash
export GITHUB_ACTOR=<user>
export GITHUB_TOKEN="$(gh auth token)"
./gradlew :patches:buildAndroid
ls patches/build/libs/patches-*.mpp
```

`gpr.user` and `gpr.key` in `~/.gradle/gradle.properties` work too. Never commit them or print the token. Load the `.mpp` in Morphe Desktop to patch an APK.

If the build says the plugin `app.morphe.patches` was not found, check the login first. The package host also fails for a minute now and then, so rerun with `--refresh-dependencies` before you change any version.

## Commit and release

semantic-release reads the commit messages:

| Type | Release |
| --- | --- |
| `feat(tiktok): ...` | minor |
| `fix`, `perf`, `bump` (app version support) | patch |
| `chore`, `docs`, `ci`, `refactor` | none |

1. Branch from `dev` and open the pull request against `dev`. `build.yml` builds it.
2. A push to `dev` publishes a pre-release such as `v1.18.0-dev.1`, and a workflow opens the dev to main pull request.
3. Merging that pull request publishes the stable release, then merges `main` back into `dev`. Ask the user before merging it, because phones that added the source get the update.

The release writes `CHANGELOG.md`, `patches-list.json`, `patches-bundle.json`, the `version` in `gradle.properties`, and the marked blocks in `PATCHES.md` and `README.md`. Do not edit those by hand. Text outside the markers is yours to change.

Pull before you push to `dev`, since the release bot adds a `[skip ci]` commit after every release.

## Before you finish

Report which apps and versions you patched for real, which patches you only compiled, and any fingerprint you could not check. Tick `TESTING.md` only for a patch that was tried on a phone.
