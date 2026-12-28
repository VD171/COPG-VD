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

# Tests

`version-rule-test.sh` runs on a PC and needs only a C++17 compiler. The Android version rule exists twice, in `module/version.sh` for the boot scripts and in `zygisk/version_rule.hpp` for the library. The test feeds both the same cases, fails if any answer differs, and checks the promises the documentation makes: the SDK is never above the real one, a lowered SDK always comes with its `sdk_full`, and "Up to this ROM" applies all four values or none. CI runs it on every push.

```sh
tests/version-rule-test.sh
```

## Property virtualizer probes

Standalone probes for the clean-room property virtualizer (`zygisk/prop_virtualizer.cpp`). They are not built with the module, compile them by hand against an installed NDK and run them from a fresh `adb shell` child on the target device. They do not load the Zygisk module, create keystore keys, or modify the COPG-VD config, global properties or Google data.

```sh
TOOLCHAIN="$ANDROID_NDK_HOME/toolchains/llvm/prebuilt/linux-x86_64/bin"
"$TOOLCHAIN/aarch64-linux-android28-clang++" -std=c++17 -O2 -static-libstdc++ \
  -Izygisk tests/prop_virtualizer_cold_probe.cpp zygisk/prop_virtualizer.cpp \
  -o prop-virtualizer-cold-probe
adb push prop-virtualizer-cold-probe /data/local/tmp/
adb shell chmod 755 /data/local/tmp/prop-virtualizer-cold-probe
adb shell /data/local/tmp/prop-virtualizer-cold-probe        # cold: nothing read before install()
adb shell /data/local/tmp/prop-virtualizer-cold-probe prime  # control: fingerprint read first
```

- `prop_virtualizer_probe.cpp`, long-to-short replacement, repeated callback reads, serial metadata, repeat install and board API preservation.
- `prop_virtualizer_cold_probe.cpp`, a cold process (no property read before `install()`) must still see the spoofed fingerprint, it exits non-zero if any value is wrong. The `prime` argument reads the fingerprint first as a control. Each probe prints a one-line JSON result.
