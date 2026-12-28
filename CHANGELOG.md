<!--
  ======================================================================
   COPG-VD  ::  global device spoofer
   Spoof your device fingerprint and build.

   Copyright (C) 2026  AlirezaParsi & VD171 (Fork by VD171)
   SPDX-License-Identifier: AGPL-3.0-or-later

   Licensed under the GNU AGPL v3.0 or later. You may obtain a copy at
   https://www.gnu.org/licenses/agpl-3.0.html

   Site           : https://vd171.ru
   Site           : https://vd.priv8.ru
   Site           : https://vd171.github.io/VD-Modules/
   Source         : https://github.com/VD171/COPG-VD
   GitHub         : @VD171 https://github.com/VD171
   XDA-Developers : @VD171 https://xdaforums.com/m/vd171.4699873/
   XDA thread     : https://xdaforums.com/t/COPG-VD.4807698/
   Telegram       : @VD_Priv8 https://t.me/VD_Priv8
   Channel        : @Priv8_VD https://t.me/Priv8_VD
   Discord        : @VD.Priv8 https://discord.com/users/1296831918989639721
   E-mail         : vd.priv8@pm.me
  ======================================================================
-->

# Changelog

## v6.27-vd

- Fix the boot auto-update and Analyze rejecting valid configurations, including the one shipped with the module: a compact value such as `"process_overrides": {}` was reported as a broken file, so the profile silently stopped updating. The check now parses the JSON properly and points at the exact line when something is really wrong.
- The WebUI can no longer lose your configuration. Every change is applied on top of the file as it is on disk, written atomically, and refused when the file cannot be read, instead of replacing it with an almost empty one.
- Until the configuration is read, the interface says it is loading (or that it failed) instead of showing an empty profile. Saving the Device tab at that moment could erase the real one.
- Restoring a backup now checks that the file is a COPG-VD configuration first, and keeps a copy of the one it replaces.
- Saving the Device tab writes only the fields you changed, so it no longer undoes a profile that was updated in the background.
- The pending restart notice compares the configuration with the one applied at boot, so interface preferences no longer trigger it.
- Changing the language, verbose logs or the boot auto-update no longer restarts Google Play.
- Large logs are exported completely (they could be saved as an empty file), and viewing the live log no longer clears the device log.
- Unsaved edits in the Device tab survive switching tabs and languages.
- The interface stays responsive when the root manager does not answer.
- The whole interface can be used from the keyboard and with a screen reader, with dialogs that keep and return the focus.
- **Spoof Android version** was rebuilt. **Up to this ROM** now applies a complete version, the same or older, instead of mixing an old SDK with the current version. **Force** works after a reboot and asks for confirmation first. The Device tab shows what each choice would do. The SDK number still never goes above the real one.
- If the phone softloops or does not finish starting with a changed Android version, the change is undone by itself.
- Fix the version policy selector, which always showed "Never", and the links in the module information window.
- `sys.oem_unlock_allowed` is now spoofed on devices that create it late in the boot, where it was skipped.
- A power loss during an update can no longer leave the old library in place while the screen says it is up to date, and a file changed before the restart no longer undoes the whole update.
- With the update at boot turned off, an update started by hand now finishes on the next boot. Its library used to stay waiting.
- On phones that also run 32-bit apps, updating the module over the internet left those apps with the old library. Both are updated now. The updater itself is only replaced by installing the zip, so install this version that way once.
- Files created by the module are no longer writable by other users, and existing ones are corrected at boot.
- Analyze follows the same version rules as the module.
- An option changed while an update is running shows that it is waiting to be saved.
- The result of a tool scrolls into view when it opens below the edge of the screen.
- Long operations (checking, updating, fetching a profile, listing the apps) no longer freeze the interface while they run.
- The module updater keeps trying until the network is up after a boot on existing installs too. Before, only fresh installs did.
- A pending update of the native library is now swapped in before Android starts loading it, so it always takes effect on that same boot.
- A Pixel profile is updated within its own channel, looked up by its exact build instead of guessed. When the build is not in the list nothing is applied, and Tools says so.
- A field set for one app in `process_overrides` no longer leaks into the properties of the whole device or confuses the profile updater. Only the profile itself counts there. An override now also covers the sub-processes of its app, the way the scope lists do.
- The Android version is decided by one rule everywhere: a lowered SDK always takes its `sdk_full` along, numbers with a leading zero are refused, and `android.os.Build`, the property hook and the boot properties can no longer show different versions.
- The property hook leaves removed fields alone and reports `ro.soc.model` the way the rest of the module does.
- The boot auto-update no longer rewrites the copy of what this boot applied, so the pending restart notice shows after it changes the profile.
- Saving the Device tab with nothing changed no longer restarts Google Play, and changing the version policy does not either, since it only applies on the next boot.
- A link to a section inside the module information window scrolls to it instead of opening a browser.
- WebUI: after the version guard turns a changed version off, a "Try again" button retries the same choice. Picking the option already shown did nothing.
- WebUI: a profile fetch or update that finishes while the page was paused no longer leaves the screen showing the old profile, and one failed status check no longer reports the whole command as failed.
- WebUI: saving, typing on while it saves and then undoing the edit now saves the undo. Reloading the configuration keeps what you are typing. The scope switches stay disabled until the configuration was read.
- Updating the profile no longer deletes properties the ROM is using. The cleanup group removes the ones that name a custom ROM at boot only, everything else is still re-applied right away.
- Fix a rare corruption of the property memory on KernelSU and APatch, after which nothing could list the system properties until a restart. The memory is now compacted at boot only, and only in the areas where the module deleted something.
- WebUI: dropdown lists stay within the screen when the phone is in landscape, and dragging past their end no longer closes them.
- WebUI: when the list of installed apps cannot be read, the app picker says so instead of opening with only the apps already chosen.
- WebUI: works again on the older WebViews that Android 9 to 11 phones may still have. The dialogs were drawn off the screen, the backup file picker, the README and the licenses did not open, and changing tabs raised an error.
- WebUI: the backup file search lists the folder once and filters as you type.
- Nothing is left in `/data/local/tmp`: the installer's headless markers are read once and removed, and the feed signature is checked in the module's private folder.
- Uninstalling the module also removes what its updater left on the phone (download cache, rollback copies, logs). Your configuration and the updater choices stay.
- Analyze no longer warns that the fingerprint is missing from the device properties in the scoped modes, where it is delivered to each app and never goes there.
- Revise the translations in all 21 languages: restore lost accents, fix wrong or inverted meanings, and name each button the way it appears on screen.

## v6.26.1-vd

- Packaging: the signed update baseline now matches the shipped build, so a fresh install no longer performs a one-time redundant self-update.

## v6.26-vd

- The Settings scale control now shows a live percentage as you drag the slider.
- The themed dropdowns are fully keyboard-navigable (arrow keys and Enter) with a visible focus style.
- The Updates tab is more reliable: it no longer stalls while checking for updates, and the in-app updater can reach its feed.
- Fetch Pixel profile classifies the release, beta, or canary channel by the build itself, not the product name.
- The About tab lists the full contact chain.
- Internal robustness and build-tooling fixes.

## v6.25-vd

- Fix the English label of the build selector, which showed the raw key instead of "Build".
- Fix inconsistent German umlauts across the translations.
- An unrecognized or "auto" language setting now auto-detects the device language instead of falling back to English.
- The updater config selects (channel, profile, network) now use the same themed dropdown as the rest of the app.
- The updater no longer offers the non-hardened signature profile, so manifest verification can no longer be weakened by a tap.
- Internal consistency fixes to the version-spoofing logic.

## v6.24.1-vd

- Fix the Fetch Pixel profile selectors: the device and build dropdowns could close themselves the moment the list scrolled, so a long list such as the device picker would not stay open. They now open and scroll normally.

## v6.24-vd

- Fetch Pixel profile now lets you choose a specific build, not only the newest. Pick device, channel and then a build from the recent history (the newest one is marked), and the module fetches exactly that profile. The channel list shows just the channel name (Release, Beta or Canary), with the dates moved into the build list.
- The selection menus across the WebUI are now themed dropdowns that match the rest of the module, in place of the device's native picker.
- A device fingerprint stored with escaped slashes is now read and written with clean slashes, so the spoofed fingerprint is always well-formed no matter how the profile was saved.

## v6.23-vd

- The WebUI now follows a language switch everywhere. The Updates panel and the live progress toast re-render in the language you pick, instead of staying on the one that was active when the panel opened.
- New interface-scale control in the System tab, so you can size the WebUI to your screen.
- The fingerprint auto-update is sturdier at boot. A process wedged elsewhere on the device can no longer stall the once-per-boot profile refresh, and the environment read it depends on is hardened against unusual values.

## v6.22-vd

- The fingerprint auto-update is now signed end to end. The feed publishes a detached signature for every resource, and the module verifies it before applying anything, refusing an unsigned or tampered profile (fail-closed). The feed has its own signing key, separate from the module-release key, so a compromise of one never forges the other.
- The WebUI moves to the shared look used across the modules: a three-way theme (automatic, dark or light) that can follow your system, self-hosted fonts, and a cleaner, consistent interface.
- The "restart Play Services" action now also restarts the Play Store, matching what saving your configuration already did, so a fresh integrity check sees the current profile everywhere.
- Coherence: the verified-boot state and API-level properties are adjusted only when your device already exposes them, mirroring a stock device instead of adding values stock would not have.
- The self-updater is sturdier: it no longer resumes an outdated or downgrade update after you reflash a newer build, even before the next reboot.

## v6.21-vd

- The Android version spoof now applies reliably in the scoped modes (Play Store, whitelist, blacklist). Before, in those modes the version policy was read from a place the app process cannot reach, so the version fields were silently left unspoofed and the attempt could leave a detectable trace. The policy is now resolved once up front, in a context that can read it, and reused.
- Coherence: in global mode the board-level first-API-level property is adjusted only when your device already exposes it, matching the many stock devices that do not (creating it where stock has none was itself a giveaway). The product-level first-API-level is still set as before.
- The WebUI now saves configuration values that contain backslashes or other special characters without corrupting them on write.
- The bundled example configuration shows process_overrides as an object, which is what the module reads (an array was silently ignored).

## v6.20-vd

- The VDLU self-updater moves to engine v9, in step with the rest of the fleet. An update check now always returns promptly with a clear state (up to date, busy, offline, or failed) instead of ever stalling on an empty response, and a per-ABI install trims to the files that ABI needs rather than refetching the whole package.
- Security: the bundled build-provenance metadata no longer names specific test devices. It records only the tested architecture.
- The upstream project's Apache-2.0 license text now ships as LICENSE-APACHE. COPG-VD forks the upstream COPG under the GNU AGPL-3.0-or-later, and the bundled upstream code keeps its original Apache-2.0 license.
- Documentation: the WebUI's network behavior is now described accurately across the README, the docs and the About tab. The module runs on your device, and only its update features reach the internet, and only when you use them. No functionality changed.
- Housekeeping: refreshed the bundled update widget and its translations, code comments and project metadata to the shared fleet conventions.

## v6.19-vd

- The spoofed Android version can no longer raise the SDK above your device's real framework version, even when the version policy is set to Force. Claiming a higher SDK than the framework actually is makes apps call APIs that do not exist and softloops the device, so the module now caps the SDK at the real value under every policy (the other version fields, such as the release name, are still forced). If forcing the version left you stuck in a softloop, this removes the cause.
- COPG-VD is now licensed under the GNU AGPL-3.0-or-later (previously Apache-2.0). Bundled upstream components keep their original licenses.

## v6.18-vd

- A malformed or very deeply nested configuration file can no longer crash the module. The config reader now caps how deep it will parse and rejects pathological input safely, instead of overflowing the stack.
- The in-place self-updater is more reliable: it no longer trips over its own trust anchor, waits cleanly instead of colliding when an update is already running, and reports a network problem more clearly.

## v6.17-vd

- The About page no longer opens a web browser on its own. On some manager/WebView setups, opening the module's documentation (or tapping a link inside it) could launch the browser and start opening GitHub pages by itself. Links in the docs now open only on a deliberate tap, and never automatically.
- The installer now checks the flashable zip before it installs anything: every shipped file carries a checksum, and if the download arrived corrupted or truncated the install stops with a clear message instead of flashing a broken module. On an installer that has no checksum tool it simply skips the check, so a normal install is never blocked.
- COPG-VD is now built for 32-bit x86 too: the module and its self-updater cover all four ABIs (arm64-v8a, armeabi-v7a, x86, x86_64), including x86 emulators.

## v6.16-vd

- Backup and Restore work again. The configuration moved into its own folder a few versions back, but the Backup/Restore tool was still looking for it in the old location, so both failed. It now reads from and writes to the current location (with a fallback to the old one). Thanks to tahsinahmed2 for the report (#29).

## v6.15-vd

- Security hardening of the self-updater: if the setting that controls signature verification is ever garbled (a typo, stray whitespace or odd casing), the updater now refuses the update instead of quietly trusting it. The default install was always safe, this closes the door on a hand-edited config being tricked into accepting a tampered update.
- The in-app Updates panel is more polished: the Portuguese translation is complete, the boot-retry input fields are readable again, and a pending reboot no longer interrupts a download that is already running.

## v6.14-vd

- The scope picker (whitelist and blacklist) now lists every target on the device: the installed apps with their icon and real name, plus the actual process names, including an app's hidden sub-processes that are not listed while they are not running. There is a search box to find any of them fast, so a scoped list can target exactly what the Google Play mode targets. Thanks to wfire06100 for the request (#26).
- The in-app Updates panel is now translated into every language the WebUI supports, instead of staying in English.
- Profile updates are more reliable: the step that merges a fetched profile into your local config now uses a real JSON parser, so an unusual but valid config layout can no longer make an update fail. The full flashable zip and your own settings are untouched.
- The in-app Updates panel now works out of the box on a device that never fetched the updater downloader before: it downloads and verifies the downloader on first use, so the incremental self-update no longer needs the toolchain to be present already (v6.13 shipped a WebUI that assumed it was). The full flashable zip was never affected.
- The Updates panel recovers if an update is interrupted: a run that dies midway no longer leaves the panel stuck on "updating", it detects the stalled state and offers Resume.
- When your device is already newer than what the feed offers, the panel now says so plainly instead of showing an error.
- COPG-VD keeps itself current without getting in your way: it checks quietly when you open its page in the manager (a progress toast only shows up if there is an actual download), and if you booted with no network it waits patiently and fetches once you are back online.
- That boot-time wait is battery-safe by design: it sleeps instead of holding a wakelock, never wakes the radio just to look, and only makes a real request once the network has actually returned.

## v6.13-vd

- The flashable zip is a fraction of its former size (about 2 MB, down from ~13 MB). COPG-VD no longer bundles the update toolchain inside the module: the signature check is a tiny embedded verifier, and the downloader is fetched once over HTTPS, checked against a signed and pinned hash before it is ever run, and kept outside the module so it is never fetched again unless you fully reinstall. Updates are gzip-based now, so no compressor ships either.
- Profile updates are device-aware: a Pixel profile you fetched yourself (any device, not only the one that ships in the box) now updates to its own newest build, instead of refusing because it is not the bundled profile. Thanks to wfire06100 for the report (#28).

## v6.12-vd

- COPG-VD now updates itself in place, with no re-flash: it fetches only the files that changed (content-addressed blobs plus a signed manifest) instead of pulling the whole zip again. Every update must carry a valid ed25519 signature and downgrades are refused, so the update channel cannot hand you a tampered or older build, the full zip stays available as a fallback. A new Updates panel in the WebUI shows progress and lets you cancel, and the update state lives outside the module so it survives a re-flash. When an update touches the native library it is staged and applied on the next reboot.
- The device manufacturer is now always spoofed in step with the rest of the profile. The separate manufacturer on/off switch is gone: turning it off kept the real manufacturer while the brand, model and device were spoofed, which read as inconsistent.
- Cold-started apps always see the spoofed fingerprint now: fixed a case where a process that read no property before the module kicked in could keep the real build fingerprint. Thanks to Hsukqi Lee for the report and fix.
- Headless / command-line installs (ksud / magisk from a shell) no longer wait on the volume-key prompts: they resolve to their defaults, so an install over SSH or in a script no longer hangs. The volume prompts still work normally when you flash from the manager app.
- The chip (SoC) maker and model reported by `Build.SOC_MANUFACTURER` and `Build.SOC_MODEL` now follow the profile too, in step with the matching system properties.

## v6.11-vd

- Fixed a regression from v6.10 that could break hardware-backed integrity and WebView on some setups: a module file descriptor is now released before the app starts, instead of lingering in the target process.
- Configuration, logs and state now live in their own `/data/adb/COPG-VD/` directory, an existing `/data/adb/COPG-VD.json` is moved there automatically and keeps working.
- Settings (resetprop, auto-update, manufacturer, version policy) are kept in the config file, so they survive a module update.
- The boot-time profile auto-update now reports its result and fails visibly instead of silently when the source cannot be reached.
- A minified config file no longer trips the analyzer or the updater.
- The README tab in the WebUI renders cleanly, and the bundled fonts and library now ship their licenses.

## v6.10-vd

- New: a dedicated DRM / Widevine target list, independent of the main scope, the DRM spoof can now apply to its own set of apps (off by default).
- Keep attestation IDs and native properties coherent: fixed a native system-property crash and the `*_FOR_ATTESTATION` fields, so the keystore no longer reports `CANNOT_ATTEST_IDS`.
- Diagnostics: one button under Tools to read and export module, config, logs, device and load status for a bug report.
- Clearer errors: the profile fetch and the updater now show the real reason instead of a generic exit code.
- Fixed the updater refusing a correctly-formatted config, and restored missing English strings.

## v6.9.8-vd

- Fixed a false-positive risk flag from the KernelSU-Next module scanner: the conflict-module list is written so its wildcard no longer coincides with a risk pattern, with no change to which modules it clears.

## v6.7.0-vd .. v6.9.7-vd

Spoofing:
- Per-process field overrides: a field can take a different value in a specific process through `process_overrides` (a map of process name to field/value), layered on top of the profile. Scoped modes only, per process, the global version safeguards still apply.
- A changed profile now reaches a newly started or reopened target app without a reboot: the module re-reads the config per targeted process (while the process is still privileged, and only when the file actually changed) instead of once at boot.
- Boot-state group now also covers `ro.crypto.state` and the Samsung `fmp_config`/`dp_fw_check` properties when the device has them, cleanup normalizes build type/tags to a release build and removes custom-ROM version markers.
- The attestation security-patch file is written in the keyed per-partition format from the profile's security patch.

Profiles:
- New "Fetch Pixel profile" button: pick a Pixel device and a release channel (canary / beta / release) and apply its latest profile in one step, from [github.com/VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop).
- The profile download (this fetch and the on-device JSON auto-update) uses the module's own bundled downloader, not a `curl`/`wget` from `PATH` that may belong to another app and fail to run.

Applying changes:
- A "Restart Play Services" action applies a changed profile to Play Integrity on its next attestation, with no reboot, other apps apply it when closed and reopened. Tools shows when changes are pending and still offers a full reboot.

WebUI:
- Each Tools action (Analyze, Check Update, Update Now, Backup/Restore, Logcat) has its own collapsible output panel under its button, instead of one shared log window, Logcat moved to Tools with start/stop controls. Short status messages show as a brief toast.
- Optional verbose-logging toggle for detailed module logs.
- The back button returns to the previous tab (closing an open dialog first) instead of always jumping to the About screen.
- All 21 languages brought fully up to date with every string added across v6.

_A changed profile reaches a process the next time it starts: Play Services and other apps pick it up when restarted or reopened, so a full reboot is no longer required to apply one._

## v6.0.0-vd .. v6.6.5-vd

Spoofing:
- Scope modes: the spoof can target processes instead of the whole system, global, whitelist, blacklist or Google Play (the default). In a scoped mode the device identity is delivered per process instead of through the global properties.
- Three engines, each on/off: the Build fields (JNI), a property hook for the targeted processes, and resetprop. Resetprop is managed by group (identity, version, boot state, SELinux, adb/usb, anti-emulator and cleanup), each switchable.
- Fields can be set, set empty or deleted, not only set: `"KEY": "value"` sets it, `"KEY": ""` sets it empty, a `COPG-VD-Delete` list removes it, and a missing key keeps the ROM's value. The Android version group is never deletable.
- A DRM / Widevine engine, off by default: it reports a chosen Widevine security level, L1 or L3.
- A `global_fields` list applies the named Build fields device-wide even in a scoped mode, so a value stays consistent everywhere. For coherence-safe fields only, never identity, never the Android version group.
- `first_api_level` is set, aligned to the spoofed build.
- The shipped profile is the Pixel 9a, refreshed by a daily job.
- The zygisk library is less than half the size (~205 KB), built without the bundled JSON library, iostreams or exceptions, with a stricter config parser.

WebUI (rebuilt):
- A new "device identity console" design, light and dark, machine data in a monospace font, with an active-profile plate showing model, fingerprint and scope.
- An About tab is the landing page: project, license, contacts and support, all on-device.
- Five tabs: About, Device, Spoofing, System, Tools. The Device tab groups fields into categories (Identity, Hardware, Build, Version), each field is set per state (Spoof, Skip, Empty, Null or Global) with the top bar pinned while you scroll. The version and launch-API fields offer only Spoof or Skip.
- Scope, engines and resetprop groups each have their own control, every item has an info button, and the language picker (21 languages) sits in the header.
- Tools gathers Analyze, Check Update, Update Now, Backup/Restore and the boot auto-update toggle.
- No network: the fonts and assets stay inside the module.

_The Build fields and the version group only reach `android.os.Build` after a reboot: resetprop is re-applied right away, but zygisk reads the config when zygote starts._

## v5.2.1-vd
- Updated FINGERPRINT and Build info to: ZP11.260918.007 (security patch 2026-10-05).

## v5.2.0-vd
- The WebUI and README are now available in 21 languages (English plus ar cs de es fa fr hi in it ja ko nl pl pt ru sv th tr vi zh). A language selector sits in Settings, English is embedded, so a blocked fetch falls back to English instead of showing raw keys.

## v5.1.1-vd
- Updated FINGERPRINT and Build info to: ZP11.260821.010 (security patch 2026-09-05).

## v5.1.0-vd
- The Android version is no longer spoofed. ANDROID_VERSION, SDK_INT, SDK_FULL and CODENAME describe the ROM, not the build being spoofed. A device told its SDK is newer than it really is has apps calling APIs its framework does not have: Google's apps crash, the phone reboots, and it starts over. That is a softloop, the boot itself completes, so nothing shows up in the boot logs and nobody finds the cause.
 . They are gone from the config the module ships, and the daily job never writes them again.
 . A config that already carries them is cleaned when you update, keeping a .bak.
 . A three-state selector in the WebUI decides whether they are applied at all: Never (default), Up to this ROM (only what does not exceed it), Force (as written, this is what causes the softloop).
 . The real version is read from /system/build.prop. Never from getprop, which is the very thing this module falsifies.
- Fixed ro.build.version.release_or_codename being given the literal string "REL". By AOSP it holds the release number when the codename is REL, so the module was publishing a combination no real device reports.
- Added Analyze to the WebUI: checks the config against the ROM and against itself: version vs ROM, whether the file still parses (a broken one makes the module spoof nothing, and only logcat says so), whether the fingerprint agrees with the fields around it, keys the module does not read, dates, and whether the props already carry what the config asks for.
- Settings can now be declared in COPG-VD.json, in a COPG-VD-Settings object: resetprop, autoupdate, spoof_manufacturer and spoof_version. The WebUI writes both the config and the flag files.
 . "spoof_version": "force" is refused from the config and downgraded to "rom", restoring an old backup must not re-arm the dangerous mode behind your back. Arm it in the WebUI.
- "Spoof ro.product.manufacturer" no longer edits service.sh, so it survives module updates. If you had it off, set it again after updating.
- Fixed the prop reader taking several lines at once when the config holds more than one object.
- Fixed updates failing on the device while passing on a PC: the field list was written across two lines, and Android's awk refuses a newline inside a -v assignment. Half the fields were never refreshed, silently.

_The version group only reaches apps after a reboot. If you came from v5.0.x and the phone kept rebooting on its own, this is the update that stops it._

## v5.0.1-vd
- The WebUI content security policy is now declared in the page itself, not only in config.json. KsuWebUIStandalone, which is what Magisk users run, does not read config.json, so on Magisk there was no policy at all.
- The daily job that refreshes COPG-VD.json.example will never replace a build with an older one, the same rule the on-device updater already followed.

_No change to the spoofing itself. Coming from v5.0.0-vd is optional, coming from anything older is not._

## v5.0.0-vd
- Added COPG-VD.json auto-update, from the WebUI (Check Update / Update Now) or once per boot.
 . Only the build fields are rewritten, everything else you customized is kept: extra keys, custom BOOTLOADER/BOARD/HARDWARE, other objects, key order and formatting.
 . Nothing is applied if your config spoofs another device.
 . Never goes backwards: a build older than the one installed is refused.
 . Updates /data/adb/COPG-VD.json and the copy in the module folder when both exist, keeping the previous content as .bak.
 . At boot it runs in background and retries for ~10 minutes, because wifi is usually not up yet. It never delays the boot.
 . Can be turned off in the WebUI: "Auto-update JSON on boot".
- Added uninstall.sh: removes what the module generates and keeps your config file.
- Updated FINGERPRINT and Build info to: ZP11.260618.005.
- The module is now built for armeabi-v7a and x86_64 too, not only arm64-v8a.
- A daily workflow keeps COPG-VD.json.example on the newest Google build.
- The version now lives only in module.prop, and the build workflow derives versionCode from it.
- Fixed updateJson pointing to a branch that does not exist, so checking for updates works now.
- Fixed a crash inside zygote in the atexit shim: the index could run past the array, and the memory was used again after being freed.
- Fixed Build.TIME and Build.VERSION.SDK_INT_FULL getting garbage when the config has no TIMESTAMP, SDK_FULL or SDK_INT.
- The WebUI no longer loads anything from the internet: marked, the fonts, the readme and the license are inside the module.
- The WebUI no longer builds shell commands out of file names. A crafted file name on shared storage could run commands as root through the file picker.
- The WebUI content security policy went from default-src * to default-src 'none', declared both in config.json and in the page itself, so it also applies under KsuWebUIStandalone (Magisk), which does not read config.json.

_The new build only reaches android.os.Build after a reboot: resetprop is re-applied right away, but zygisk reads the config when zygote starts._

<!-- doc-footer -->

---

> _This documentation was generated with Claude (Anthropic) and is maintained by VD171. Corrections and improvements are welcome, see [CONTRIBUTING.md](CONTRIBUTING.md)._
