#!/system/bin/sh
# ======================================================================
#  COPG-VD  ::  global device spoofer
#  Spoof your device fingerprint and build: Zygisk, KernelSU/APatch/Magisk.
#
#  Copyright (C) 2026  VD171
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

rm -f /data/adb/COPG-VD/update.state
rm -f /data/adb/COPG-VD/update.log
rm -f /data/adb/COPG-VD/update.status
rm -f /data/adb/COPG-VD/COPG-VD.json.bak
rm -f /data/adb/COPG-VD/.force
rm -f /data/adb/COPG-VD/version.state /data/adb/COPG-VD/version.trial /data/adb/COPG-VD/version.tripped
rm -f /data/adb/COPG-VD/.update.*
rm -f /data/adb/COPG-VD/.job-* /data/adb/COPG-VD/*.tmp /data/adb/COPG-VD/update.log.trim
rm -rf /data/adb/COPG-VD/.fpsig.*
rm -f /data/local/tmp/.copgvd_cli /data/local/tmp/.copgvd_gphoto
rm -f /data/adb/COPG-VD.update.state /data/adb/COPG-VD.update.log
rm -f /data/adb/COPG-VD.json.bak /data/adb/.COPG-VD.update.*

# The updater keeps its state outside the module: remove it, keep the choices in its config.
VDLU_DIR=/data/adb/COPG-VD/vdlu
# >>> vdlu-uninstall >>>  (uninstall-lint: byte-identical to the canonical uninstall.sh)
# The update state belongs to this install, not to the user. Left behind, it keeps the rollback copies and the
# download cache on the device for good and hands a later install a transaction that is not its own. `config`
# holds the user's choices and stays.
# A state dir that is a link is left alone: what it points to is not this module's to empty.
case "${VDLU_DIR:-}" in
  /data/adb/?*/vdlu)
    if [ -d "$VDLU_DIR" ] && [ ! -L "$VDLU_DIR" ]; then
      for _v in "$VDLU_DIR"/* "$VDLU_DIR"/.[!.]* "$VDLU_DIR"/..?*; do
        [ -e "$_v" ] || [ -L "$_v" ] || continue
        [ "${_v##*/}" = config ] || rm -rf "$_v"
      done
    fi ;;
esac
# <<< vdlu-uninstall <<<
