# ======================================================================
#  COPG-VD  ::  global device spoofer
#  Spoof your device fingerprint and build: Zygisk, KernelSU/APatch/Magisk.
#
#  Copyright (C) 2026  AlirezaParsi & VD171
#  SPDX-License-Identifier: AGPL-3.0-or-later
#  Fork by VD171.
#
#  Free software under the GNU AGPL v3 or later. NETWORK COPYLEFT: run a
#  modified version, even as a service, and you MUST offer its source.
#
#  Site           : https://vd171.ru
#  Site           : https://vd.priv8.ru
#  Site           : https://vd171.github.io/VD-Modules/
#  Source         : https://github.com/VD171/COPG-VD
#  GitHub         : @VD171 https://github.com/VD171
#  XDA-Developers : @VD171 https://xdaforums.com/m/vd171.4699873/
#  XDA thread     : https://xdaforums.com/t/COPG-VD.4807698/
#  Telegram       : @VD_Priv8 https://t.me/VD_Priv8
#  Channel        : @Priv8_VD https://t.me/Priv8_VD
#  Discord        : @VD.Priv8 https://discord.com/users/1296831918989639721
#  E-mail         : vd.priv8@pm.me
# ======================================================================

# The root manager may install with umask 0: without this, everything created here is world-writable.
umask 022

ENABLE_GPHOTO_SPOOF=false
DATA_DIR="/data/adb/COPG-VD"
CONFIG_FILE="$DATA_DIR/COPG-VD.json"
LEGACY_JSON="/data/adb/COPG-VD.json"
CONFLICT_MODULES="COPG playintegrity playintegrityfix [i][n][t][e][g][r][i][t][y][-]*[b][o][x]"

# Headless/commandline mode: resolve the volume prompts to their default without the
# hardware key wait. On when a marker/env is set, or when `timeout` is missing (then the
# getevent prompt cannot be time-boxed and would block forever). A marker file is read
# once and removed: it answers this install only and nothing is left behind for an app to find.
CLI_MODE=false
GPHOTO_MARK=
[ -f /data/local/tmp/.copgvd_gphoto ] && GPHOTO_MARK=$(cat /data/local/tmp/.copgvd_gphoto 2>/dev/null || echo false)
{ [ -f /data/local/tmp/.copgvd_cli ] || [ -n "$COPGVD_CLI" ] || ! command -v timeout >/dev/null 2>&1; } && CLI_MODE=true
rm -f /data/local/tmp/.copgvd_cli /data/local/tmp/.copgvd_gphoto

print_box_start() {
  ui_print "╔═════════════════════════════════╗"
  ui_print "                                 "
}

print_box_end() {
  ui_print "                                 "
  ui_print "╚═════════════════════════════════╝"
}

print_empty_line() {
  ui_print "                                 "
}

print_failure_and_exit() {
  print_empty_line
  ui_print " ✗ Installation Failed!          "
  print_box_end
  exit 1
}

grep_prop() {
  local PROP_FILE="$1"
  local PROP_NAME="$2"
  if [ -f "$PROP_FILE" ]; then
    grep "^${PROP_NAME}=" "$PROP_FILE" | cut -d'=' -f2- | head -n 1
  else
    echo ""
  fi
}

print_module_version() {
  print_box_start
  ui_print "      ✦ COPG-VD Module Version ✦    "
  print_empty_line
  MODULE_PROP="$MODPATH/module.prop"
  if [ -f "$MODULE_PROP" ]; then
    MODULE_VERSION=$(grep_prop "$MODULE_PROP" "version")
    MODULE_VERSION_CODE=$(grep_prop "$MODULE_PROP" "versionCode")
    if [ -n "$MODULE_VERSION" ]; then
      ui_print " ✔ Module Version: $MODULE_VERSION "
      [ -n "$MODULE_VERSION_CODE" ] && ui_print " ✔ Version Code: $MODULE_VERSION_CODE "
    else
      ui_print " ✗ Could Not Read Module Version! "
    fi
  else
    ui_print " ✗ module.prop Not Found!        "
  fi
  print_box_end
  print_empty_line
}

prompt_gphoto_spoof() {
  print_box_start
  ui_print "      ✦ Google Photos Spoof ✦    "
  print_empty_line
  ui_print " ❓ Enable Unlimited Photos?      "
  ui_print " ➤ Volume Up: Yes (Recommended)  "
  ui_print " ➤ Volume Down: No               "
  print_box_end

  if $CLI_MODE; then
    [ -n "$COPGVD_GPHOTO" ] && ENABLE_GPHOTO_SPOOF="$COPGVD_GPHOTO"
    [ -n "$GPHOTO_MARK" ] && ENABLE_GPHOTO_SPOOF="$GPHOTO_MARK"
    # normalize to exactly true/false: the value is later used as `if $ENABLE_GPHOTO_SPOOF`,
    # so an arbitrary token (e.g. "yes") would run as a command and hang the installer.
    case "$ENABLE_GPHOTO_SPOOF" in true) ENABLE_GPHOTO_SPOOF=true ;; *) ENABLE_GPHOTO_SPOOF=false ;; esac
    ui_print " ⌨ CLI mode: Google Photos spoof = $ENABLE_GPHOTO_SPOOF"
    return
  fi

  TIMEOUT=10
  START_TIME=$(date +%s)

  while true; do
    CURRENT_TIME=$(date +%s)
    ELAPSED=$((CURRENT_TIME - START_TIME))
    if [ $ELAPSED -ge $TIMEOUT ]; then
      print_empty_line
      ui_print " ⏰ Timeout (10s) - Disabled"
      ENABLE_GPHOTO_SPOOF=false
      return
    fi

    if command -v timeout >/dev/null 2>&1; then
      EVENT=$(timeout 0.1 getevent -lc1 2>/dev/null | tr -d '\r')
    else
      EVENT=$(getevent -lc1 2>/dev/null | tr -d '\r')
    fi

    if [ -n "$EVENT" ]; then
      if echo "$EVENT" | grep -q "KEY_VOLUMEUP.*DOWN"; then
        print_empty_line
        ui_print " ✅ Enabled Unlimited Photos"
        ENABLE_GPHOTO_SPOOF=true
        return
      elif echo "$EVENT" | grep -q "KEY_VOLUMEDOWN.*DOWN"; then
        print_empty_line
        ui_print " ❌ Disabled Unlimited Photos"
        ENABLE_GPHOTO_SPOOF=false
        return
      fi
    fi

    sleep 0.1
  done
}

setup_gphoto_spoof() {
  print_box_start
  ui_print "      ✦ Google Photos Spoof ✦    "
  print_empty_line
  ui_print " ⚙ Configuring Sysconfig Files   "
  mkdir -p "$MODPATH/system/product/etc/sysconfig" "$MODPATH/system/etc/sysconfig" 2>/dev/null
  if [ -d "/system/product/etc/sysconfig" ]; then
    find /system/product/etc/sysconfig -type f | while read -r file; do
      if grep -qE "PIXEL_2020_|PIXEL_2021_|PIXEL_2019_PRELOAD|PIXEL_2018_PRELOAD|PIXEL_2017_PRELOAD|PIXEL_2022_" "$file"; then
        filename=$(basename "$file")
        grep -vE "PIXEL_2020_|PIXEL_2021_|PIXEL_2022_|PIXEL_2018_PRELOAD|PIXEL_2019_PRELOAD|PIXEL_2017_PRELOAD" "$file" > \
          "$MODPATH/system/product/etc/sysconfig/$filename" 2>/dev/null
      fi
    done
  fi
  if [ -d "/system/etc/sysconfig" ]; then
    find /system/etc/sysconfig -type f | while read -r file; do
      if grep -qE "PIXEL_2020_|PIXEL_2021_|PIXEL_2019_PRELOAD|PIXEL_2018_PRELOAD|PIXEL_2017_PRELOAD|PIXEL_2022_" "$file"; then
        filename=$(basename "$file")
        grep -vE "PIXEL_2020_|PIXEL_2021_|PIXEL_2022_|PIXEL_2018_PRELOAD|PIXEL_2019_PRELOAD|PIXEL_2017_PRELOAD" "$file" > \
          "$MODPATH/system/etc/sysconfig/$filename" 2>/dev/null
      fi
    done
  fi
  find "$MODPATH/system/product/etc/sysconfig" "$MODPATH/system/etc/sysconfig" -type f 2>/dev/null | while read -r file; do
    chmod 0644 "$file"
    chcon u:object_r:system_file:s0 "$file"
  done

  ui_print " ✔ Unlimited Photos Configured   "
  print_box_end
}

cleanup_gphoto_directories() {
  rm -rf "$MODPATH/system/etc/sysconfig" 2>/dev/null
  rm -rf "$MODPATH/system/product/etc/sysconfig" 2>/dev/null
  rm -rf "$MODPATH/product/etc/sysconfig" 2>/dev/null
  
  find "$MODPATH" -type d -empty -delete 2>/dev/null
}

migrate_version_keys() {
  UPDATER="$MODPATH/fingerprint-update.sh"
  [ -f "$UPDATER" ] || return
  saida=$(sh "$UPDATER" migrate 2>&1)
  case "$saida" in
    *status:\ migrated*)
      print_box_start
      ui_print "    ✦ Android version removed ✦   "
      print_empty_line
      ui_print " ✔ The config asked to spoof the  "
      ui_print "   Android version. That is what  "
      ui_print "   makes Google apps crash and    "
      ui_print "   the phone reboot in circles.   "
      ui_print " ➤ Removed; backup kept as .bak   "
      print_box_end
      ;;
  esac
}

check_config_file() {
  mkdir -p "$DATA_DIR"
  chmod 0700 "$DATA_DIR"
  chcon u:object_r:system_file:s0 "$DATA_DIR" 2>/dev/null
  for pair in "$LEGACY_JSON|$CONFIG_FILE" \
              "/data/adb/COPG-VD.update.state|$DATA_DIR/update.state" \
              "/data/adb/COPG-VD.update.log|$DATA_DIR/update.log"; do
      old=${pair%%|*}; new=${pair##*|}
      [ -f "$old" ] && { [ -e "$new" ] || mv -f "$old" "$new"; [ -e "$new" ] && rm -f "$old"; }
  done
  rm -f /data/adb/COPG-VD.json.bak /data/adb/.COPG-VD.update.* 2>/dev/null
  [ -f "$CONFIG_FILE" ] || cp "$MODPATH/COPG-VD.json.example" "$CONFIG_FILE"
  chmod 0644 "$CONFIG_FILE"
  chcon u:object_r:system_file:s0 "$CONFIG_FILE"
}

setup_vdlu() {
  [ -f "$MODPATH/vdlu/update.sh" ] || return 0
  chmod 0755 "$MODPATH/vdlu/update.sh" "$MODPATH/vdlu/vdlu-verify" 2>/dev/null
  [ -f "$MODPATH/post-fs-data.sh" ] && chmod 0755 "$MODPATH/post-fs-data.sh" 2>/dev/null
  # Slim build (Approach B): no bin/ ships. The embedded ed25519-mini verifiers
  # (all ABIs, ~20KB each) stay so the on-device tree matches the VDLU manifest;
  # the heavy curl toolchain is fetched into Tier-2 on first use, not bundled.
  [ -d "$MODPATH/vdlu/verify" ] &&
    find "$MODPATH/vdlu/verify" -name ed25519-mini -exec chmod 0755 {} + 2>/dev/null
  VDLU_DIR="$DATA_DIR/vdlu"
  if [ ! -f "$VDLU_DIR/config" ] && [ -f "$MODPATH/vdlu/config.default" ]; then
    mkdir -p "$VDLU_DIR"
    cp -f "$MODPATH/vdlu/config.default" "$VDLU_DIR/config"
    chmod 0644 "$VDLU_DIR/config"
    chcon u:object_r:system_file:s0 "$VDLU_DIR/config" 2>/dev/null
  fi
}

check_conflict_modules() {
  FOUND=""
  for module in $CONFLICT_MODULES; do
    for dir in $(find /data/adb/modules -mindepth 1 -maxdepth 1 -type d -iname "$module" 2>/dev/null); do
      FOUND="$FOUND $dir"
    done
  done
  [ -z "$FOUND" ] && return

  print_box_start
  ui_print " ✦ Found Conflicting Modules: ✦ "
  print_empty_line
  for found in $FOUND; do
    ui_print " . $found "
  done
  print_empty_line
  ui_print " ❓ What to do now? "
  ui_print " ➤ Volume Up: Uninstall all them. "
  ui_print " ➤ Volume Down: Do it after. "
  print_box_end

  if $CLI_MODE; then
    if [ -n "$COPGVD_CONFLICT_UNINSTALL" ]; then
      ui_print " ⌨ CLI mode: uninstalling conflicting modules"
      for found in $FOUND; do
        touch "$found/disable"
        touch "$found/remove"
      done
      return
    fi
    ui_print " ⌨ CLI mode: conflicting modules present - aborting"
    ui_print "   (uninstall them first, or set COPGVD_CONFLICT_UNINSTALL=1)"
    print_failure_and_exit
    return
  fi

  TIMEOUT=10
  START_TIME=$(date +%s)

  while true; do
    CURRENT_TIME=$(date +%s)
    ELAPSED=$((CURRENT_TIME - START_TIME))
    if [ $ELAPSED -ge $TIMEOUT ]; then
      print_empty_line
      print_box_start
      ui_print " ⏰ Timeout (10s) - Do it after."
      print_failure_and_exit
      return
    fi

    if command -v timeout >/dev/null 2>&1; then
      EVENT=$(timeout 0.1 getevent -lc1 2>/dev/null | tr -d '\r')
    else
      EVENT=$(getevent -lc1 2>/dev/null | tr -d '\r')
    fi

    if [ -n "$EVENT" ]; then
      if echo "$EVENT" | grep -q "KEY_VOLUMEUP.*DOWN"; then
        print_empty_line
        print_box_start
        ui_print " ✅ Uninstall all them."
        for found in $FOUND; do
          touch "$found/disable"
          touch "$found/remove"
        done
        print_box_end
        return
      elif echo "$EVENT" | grep -q "KEY_VOLUMEDOWN.*DOWN"; then
        print_empty_line
        print_box_start
        ui_print " ❌ Do it after."
        print_failure_and_exit
        return
      fi
    fi

    sleep 0.1
  done

}

print_module_version

if ! $BOOTMODE; then
  print_box_start
  ui_print "      ✦ Installation Error ✦     "
  print_empty_line
  ui_print " ✗ Recovery Mode Not Supported!  "
  ui_print " ➤ Install via Magisk/KSU/APatch "
  print_failure_and_exit
fi

if [ "$API" -lt 28 ]; then
  print_box_start
  ui_print "      ✦ Installation Error ✦     "
  print_empty_line
  ui_print " ✗ Android Version Too Old!      "
  ui_print " ➤ Requires Android 9.0+         "
  print_failure_and_exit
fi

# Flash-time integrity gate: verify each shipped file against its .sha256
# companion and ABORT on mismatch, safe-skips without `sha256sum -c`.
# Runs on the pristine payload, before any setup touches it.
[ -f "$MODPATH/.vd/sha256-gate.sh" ] || abort "! The integrity gate is missing from this zip (cut short?). Flash aborted, re-download the zip."
. "$MODPATH/.vd/sha256-gate.sh"
# .vd/ and the .sha256 companions are flash-time only and out of the VDLU baseline; drop them
# so the on-device tree matches the manifest.
rm -rf "${MODPATH:?}/.vd" 2>/dev/null
find "${MODPATH:?}" -type f -name '*.sha256' -delete 2>/dev/null

check_conflict_modules
check_config_file
migrate_version_keys
setup_vdlu

chmod 0755 "$MODPATH/service.sh"
chmod 0755 "$MODPATH/fingerprint-update.sh"
chmod 0755 "$MODPATH/version.sh"
chmod 0644 "$CONFIG_FILE"
chcon u:object_r:system_file:s0 "$CONFIG_FILE"

prompt_gphoto_spoof
if $ENABLE_GPHOTO_SPOOF; then
  setup_gphoto_spoof
else
  print_box_start
  ui_print "      ✦ Google Photos Spoof ✦    "
  print_empty_line
  ui_print " ⚙ Removing Google Photos Config "
  
  cleanup_gphoto_directories
  
  ui_print " ✔ Unlimited Photos Disabled    "
  print_box_end
fi

print_empty_line
print_box_start
ui_print " ✅ Module Successfully Installed "
print_box_end
