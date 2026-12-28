#!/system/bin/sh
# ======================================================================
#  COPG-VD  ::  VDLU pre-zygote hook (flashless incremental updater)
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
# post-fs-data runs BEFORE zygote maps zygisk/<abi>.so: the only window to
# swap the .so without a second reboot. service.sh is late_start (too late).
# Fail-safe: any missing piece exits 0. The engine never fetches over the
# network here (none pre-zygote); with an https source a `boot` only resumes
# an already-staged transaction offline and swaps the staged .so.

# The root manager runs module scripts with umask 0: without this, everything created here is world-writable.
umask 022

MODDIR=${0%/*}
VDLU_DIR=/data/adb/COPG-VD/vdlu
ENGINE="$MODDIR/vdlu/update.sh"

# What Android version this boot may show, decided once and before anything reads it.
if [ -f "$MODDIR/version.sh" ]; then
	. "$MODDIR/version.sh"
	vp_boot
fi

[ -f "$ENGINE" ] || exit 0

if [ ! -f "$VDLU_DIR/config" ] && [ -f "$MODDIR/vdlu/config.default" ]; then
	mkdir -p "$VDLU_DIR"
	cp -f "$MODDIR/vdlu/config.default" "$VDLU_DIR/config"
fi
[ -f "$VDLU_DIR/config" ] || exit 0

# The config is created once, so a key added to config.default later never reaches an existing install, and one
# that got lost never comes back. Bring in the ones the engine needs before it runs, and never touch a key that
# is there, even empty: without source and channel nothing updates, key_id pins the module-update key (the
# keyring also holds the profile-feed key), and boot_retry_minutes keeps trying until the network is up, which
# at boot it never is on the first attempt. The auto_* switches are the user's choice and are not restored.
# The values are written here because config.default itself is never updated over the feed.
[ -n "$(tail -c 1 "$VDLU_DIR/config")" ] && echo >> "$VDLU_DIR/config"
for kv in source=https://vd171.github.io/VD-Modules/COPG-VD channel=stable key_id=vd-2026 boot_retry_minutes=1440; do
	grep -q "^${kv%%=*}=" "$VDLU_DIR/config" || echo "$kv" >> "$VDLU_DIR/config"
done


# auto_on_reboot decides whether a boot looks for a new version. An update already under way that still has a
# library to swap in is finished either way, also when the power went out halfway. One that failed waits for the
# user.
pending=0; grep '"reboot_pending":true' "$VDLU_DIR/journal.json" 2>/dev/null | grep -qv '"state":"ERROR"' && pending=1
[ "$pending" = 1 ] || grep -q '^auto_on_reboot=1' "$VDLU_DIR/config" || exit 0

export PATH="/system/bin:/system/xbin:$PATH"
export VDLU_DIR MODULE_DIR="$MODDIR" MODID=COPG-VD

(sh "$ENGINE" boot >>"$VDLU_DIR/boot.log" 2>&1) &
pid=$!

# A staged library has to be in place before zygote maps the old one, so wait for that swap. It needs no
# network and takes a moment. The root manager shares about 10 s among all modules here, hence the 6 s limit,
# and the engine is never killed midway. Everything else, including the wait for a network, stays in the
# background.
if [ "$pending" = 1 ]; then
	i=0
	while [ "$i" -lt 60 ] && kill -0 "$pid" 2>/dev/null; do sleep 0.1; i=$((i + 1)); done
fi

exit 0
