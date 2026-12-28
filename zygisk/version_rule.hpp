/*
 * ======================================================================
 *  COPG-VD  ::  global device spoofer
 *  Spoof your device fingerprint and build: Zygisk, KernelSU/APatch/Magisk.
 *
 *  Copyright (C) 2026  VD171
 *  SPDX-License-Identifier: AGPL-3.0-or-later
 *  Fork by VD171.
 *
 *  Free software under the GNU AGPL v3 or later. NETWORK COPYLEFT: run a
 *  modified version, even as a service, and you MUST offer its source.
 *
 *  Site           : https://vd171.ru
 *  Site           : https://vd.priv8.ru
 *  Source         : https://github.com/VD171/COPG-VD
 *  GitHub         : @VD171 https://github.com/VD171
 *  XDA-Developers : @VD171 https://xdaforums.com/m/vd171.4699873/
 *  XDA thread     : https://xdaforums.com/t/COPG-VD.4807698/
 *  Telegram       : @VD_Priv8 https://t.me/VD_Priv8
 *  Channel        : @Priv8_VD https://t.me/Priv8_VD
 *  Discord        : @VD.Priv8 https://discord.com/users/1296831918989639721
 *  E-mail         : vd.priv8@pm.me
 * ======================================================================
 */

// The Android version rule for the library: the same as vp_resolve in module/version.sh, where it is explained.
// tests/version-rule-test.sh runs both over the same cases. No Android headers, so it also builds on a PC.
#pragma once

#include <string>

namespace copgvd::version {

enum class Policy { Never, Rom, Force };

struct Rom {
    std::string release, codename = "REL", sdk_full;
    int sdk = 0;
};

// Empty or zero where the real value stays.
struct Result {
    std::string release, codename, why = "off";
    int sdk = 0, full_major = 0, full_minor = 0;
};

// A number as Android writes it: digits only, no leading zero, four at most.
inline bool number(const std::string& s, int& out) {
    if (s.empty() || s.size() > 4 || (s.size() > 1 && s[0] == '0')) return false;
    int v = 0;
    for (char c : s) {
        if (c < '0' || c > '9') return false;
        v = v * 10 + (c - '0');
    }
    out = v;
    return true;
}

inline bool clean(const std::string& s) {
    if (s.size() > 32) return false;
    for (char c : s) {
        const bool ok = (c >= '0' && c <= '9') || (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') ||
                        c == '.' || c == '_' || c == '-';
        if (!ok) return false;
    }
    return true;
}

inline std::string releaseOf(int sdk, const Rom& rom) {
    static const char* const known[] = {"5.0", "5.1", "6.0", "7.0", "7.1", "8.0", "8.1", "9",
                                        "10", "11", "12", "12", "13", "14", "15", "16"};   // SDK 21 to 36
    if (sdk == rom.sdk) return rom.release;
    if (sdk >= 21 && sdk <= 36) return known[sdk - 21];
    int real = 0;
    if (sdk > 36 && sdk < rom.sdk && number(rom.release, real)) return std::to_string(real - rom.sdk + sdk);
    return {};
}

inline bool sameRelease(const std::string& a, const std::string& b) {
    return a == b || a.rfind(b + ".", 0) == 0 || a + ".0" == b;
}

inline int sdkOf(const std::string& release, const Rom& rom) {
    if (sameRelease(release, rom.release)) return rom.sdk;
    for (int sdk = 21; sdk < rom.sdk; ++sdk) {
        const std::string r = releaseOf(sdk, rom);
        if (!r.empty() && sameRelease(release, r)) return sdk;
    }
    return 0;
}

inline Result resolve(Policy policy, const Rom& rom, const std::string& release, const std::string& sdk_text,
                      const std::string& full_text, const std::string& codename) {
    Result r;
    if (policy == Policy::Never) return r;
    r.why = "none";
    if (release.empty() && sdk_text.empty() && full_text.empty() && codename.empty()) return r;
    r.why = "mismatch";
    if (rom.sdk <= 0 || !clean(release) || !clean(codename)) return r;

    int sdk = 0, major = 0, minor = 0, rom_minor = 0;
    if (!sdk_text.empty() && (!number(sdk_text, sdk) || sdk <= 0)) return r;
    if (!full_text.empty()) {
        const size_t dot = full_text.find('.');
        if (!number(full_text.substr(0, dot), major) || major <= 0) return r;
        if (dot != std::string::npos && !number(full_text.substr(dot + 1), minor)) return r;
    }
    const size_t rom_dot = rom.sdk_full.find('.');
    if (rom_dot != std::string::npos && !number(rom.sdk_full.substr(rom_dot + 1), rom_minor)) rom_minor = 0;

    if (policy == Policy::Force) {
        r.why = "ok";
        r.release = release;
        r.codename = codename;
        if (!sdk_text.empty()) {
            if (sdk <= rom.sdk) r.sdk = sdk; else r.why = "kept";
        }
        if (!full_text.empty()) {
            if (major > rom.sdk || (major == rom.sdk && minor > rom_minor)) r.why = "kept";
            else if (major == (r.sdk ? r.sdk : rom.sdk)) { r.full_major = major; r.full_minor = minor; }
        }
        if (r.sdk && r.sdk != rom.sdk && !r.full_major) r.full_major = r.sdk;   // a lowered SDK takes its sdk_full along
        if (r.release.empty() && r.codename.empty() && !r.sdk && !r.full_major) r.why = r.why == "kept" ? "above" : "mismatch";
        return r;
    }

    if (sdk_text.empty()) sdk = major;
    if (sdk_text.empty() && full_text.empty() && !release.empty()) {
        sdk = sdkOf(release, rom);
        if (!sdk) {
            int asked = 0, real = 0;
            if (number(release.substr(0, release.find('.')), asked) &&
                number(rom.release.substr(0, rom.release.find('.')), real) && asked > real) r.why = "above";
            return r;
        }
    } else if (sdk_text.empty() && full_text.empty()) {
        sdk = rom.sdk;
    }
    if (sdk > rom.sdk) { r.why = "above"; return r; }
    std::string want = releaseOf(sdk, rom);
    if (want.empty()) return r;
    if (!release.empty()) {
        if (!sameRelease(release, want)) return r;
        if (release + ".0" != want) want = release;
    }
    const bool real_sdk = sdk == rom.sdk;
    if (!full_text.empty()) {
        if (major != sdk) return r;
        if (real_sdk && minor > rom_minor) { r.why = "above"; return r; }
    } else {
        major = sdk;
        minor = real_sdk ? rom_minor : 0;
    }
    const std::string cod = real_sdk ? rom.codename : "REL";
    if (!codename.empty() && codename != cod) return r;
    if (real_sdk && minor == rom_minor) { r.why = "same"; return r; }
    r.why = "ok";
    r.release = want;
    r.codename = cod;
    r.sdk = sdk;
    r.full_major = major;
    r.full_minor = minor;
    return r;
}

}  // namespace copgvd::version
