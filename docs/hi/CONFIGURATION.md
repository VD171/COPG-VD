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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · [Čeština](../cs/CONFIGURATION.md) · [Deutsch](../de/CONFIGURATION.md) · [Español](../es/CONFIGURATION.md) · [فارسی](../fa/CONFIGURATION.md) · [Français](../fr/CONFIGURATION.md) · हिन्दी · [Bahasa Indonesia](../id/CONFIGURATION.md) · [Italiano](../it/CONFIGURATION.md) · [日本語](../ja/CONFIGURATION.md) · [한국어](../ko/CONFIGURATION.md) · [Nederlands](../nl/CONFIGURATION.md) · [Polski](../pl/CONFIGURATION.md) · [Português](../pt/CONFIGURATION.md) · [Русский](../ru/CONFIGURATION.md) · [Svenska](../sv/CONFIGURATION.md) · [ไทย](../th/CONFIGURATION.md) · [Türkçe](../tr/CONFIGURATION.md) · [Українська](../uk/CONFIGURATION.md) · [Tiếng Việt](../vi/CONFIGURATION.md) · [中文](../zh/CONFIGURATION.md)

---

# कॉन्फ़िगरेशन संदर्भ

पूरा मॉड्यूल एक फ़ाइल द्वारा चलाया जाता है: `/data/adb/COPG-VD/COPG-VD.json`। WebUI इसे आपके लिए लिखती है,
लेकिन आप इसे हाथ से संपादित कर सकते हैं। एक भेजा गया उदाहरण `module/COPG-VD.json.example` पर रहता है।
यही एकमात्र सत्य-स्रोत है। मॉड्यूल डायरेक्टरी के नीचे की प्रति केवल इस बात का रिकॉर्ड है कि पिछले boot ने क्या लागू किया। किसी पुराने संस्करण से `/data/adb/COPG-VD.json` पर बची हुई कॉन्फ़िग स्वचालित रूप से इस डायरेक्टरी में स्थानांतरित कर दी जाती है। मॉड्यूल का अपना लॉग और स्थिति (`update.log`, `update.state`, `version.state`) और मॉड्यूल अपडेटर का फ़ोल्डर (`vdlu/`) भी यहीं रहते हैं।

नियम:

- **स्ट्रिंग केवल दोहरे उद्धरण चिह्नों का उपयोग करती हैं**, जैसा कि JSON में।
- **हर फ़ील्ड वैकल्पिक है।** जो फ़ील्ड प्रदान नहीं की जाती उसे छोड़ दिया जाता है और ROM का अपना
  मान रखा जाता है।
- हाथ से संपादित करने के बाद **विश्लेषण करें** चलाएँ: एक फ़ाइल जो parse नहीं होती वह मॉड्यूल को **कुछ भी**
  spoof नहीं करने देती, और केवल logcat ही यह बताता है।

## शीर्ष-स्तरीय keys

| Key | प्रकार | अर्थ |
|---|---|---|
| `scope_mode` | string | `playstore` (डिफ़ॉल्ट), `global`, `whitelist` या `blacklist`। [USER-GUIDE.md](USER-GUIDE.md) देखें। |
| `scope_whitelist` | array | वे पैकेज जिन्हें `scope_mode` के `whitelist` होने पर spoof मिलता है। |
| `scope_blacklist` | array | वे पैकेज जो `scope_mode` के `blacklist` होने पर बाहर रखे जाते हैं। |
| `scope_playstore_targets` | array | वे प्रोसेस जिन्हें `scope_mode` के `playstore` होने पर spoof मिलता है। खाली या अनुपस्थित होने का अर्थ है Google Play services, उसका unstable प्रोसेस और Play Store। |
| `COPG-VD` | object | प्रोफ़ाइल: प्रस्तुत करने के लिए Build फ़ील्ड (नीचे देखें)। |
| `COPG-VD-Delete` | array | सेट करने के बजाय हटाने के लिए फ़ील्ड नाम (Build फ़ील्ड null हो जाता है, एक property को `resetprop --delete` से हटाया जाता है)। |
| `COPG-VD-Settings` | object | मॉड्यूल सेटिंग्स जो प्रोफ़ाइल के साथ यात्रा करती हैं (नीचे देखें)। |
| `motor_jni` | bool | Build-फ़ील्ड इंजन (`android.os.Build.*` को फिर से लिखता है)। डिफ़ॉल्ट `true`। |
| `motor_prop_hook` | bool | प्रति-प्रोसेस property इंजन (clean-room property remap)। यह केवल तब चलता है जब `prop_method` `mmap` हो। |
| `prop_method` | string | `off` (डिफ़ॉल्ट) या `mmap`। `off` होने पर property इंजन कुछ नहीं करता। |
| `resetprop` | object | डिवाइस-भर के property समूह: `{ "enabled": true, "grupos": { "identity": true } }`। समूह हैं `identity`, `version`, `boot_state`, `selinux_bootmode`, `adb_usb`, `anti_emulator` और `cleanup`। छोड़ा गया समूह चालू रहता है। |
| `motor_drm` | bool | DRM / Widevine इंजन। डिफ़ॉल्ट `false`। |
| `drm_targets` | array | वे ऐप्स जिन्हें `scope_mode` की परवाह किए बिना DRM spoof मिलता है। खाली = scope का अनुसरण करें। |
| `global_fields` | array | Build फ़ील्ड जो scoped मोड में भी डिवाइस-भर में लागू होते हैं, केवल सुसंगतता-सुरक्षित फ़ील्ड के लिए। |
| `process_overrides` | object | प्रति-प्रोसेस फ़ील्ड ओवरराइड: `{ "process.name": { "FIELD": "value" } }`। एक प्रविष्टि उस ऐप के उप-प्रोसेस को भी कवर करती है। |
| `verbose_logs` | bool | डिबगिंग के लिए अतिरिक्त logcat विवरण। डिफ़ॉल्ट `false`। |

## `COPG-VD` प्रोफ़ाइल object

प्रत्येक प्रविष्टि एक डिवाइस फ़ील्ड है जो लक्षित प्रोसेस को प्रस्तुत की जाती है। सामान्य वाली:

| समूह | फ़ील्ड |
|---|---|
| Identity | `BRAND`, `DEVICE`, `MANUFACTURER`, `MODEL`, `PRODUCT`, `FINGERPRINT`, `BOARD`, `HARDWARE` |
| Build id | `DISPLAY`, `ID`, `INCREMENTAL`, `TIMESTAMP`, `HOST`, `USER`, `BOOTLOADER`, `ODM_SKU`, `SKU` |
| Attestation | `SECURITY_PATCH`, `FIRST_API_LEVEL`, `UUID`, `SDK_FINGERPRINT` |
| Version (विशेष) | `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`, `PREVIEW_SDK` |

`*_FOR_ATTESTATION` Build फ़ील्ड (`BRAND_FOR_ATTESTATION`, `DEVICE_FOR_ATTESTATION`,
`MANUFACTURER_FOR_ATTESTATION`, `MODEL_FOR_ATTESTATION`, `PRODUCT_FOR_ATTESTATION`) अपनी अलग
key नहीं हैं: ये हमेशा सादे फ़ील्ड को प्रतिबिंबित करते हैं, इसलिए दोनों में कभी अंतर नहीं होता। `TYPE` और
`TAGS` हमेशा `user` और `release-keys` के रूप में प्रस्तुत किए जाते हैं।

> **version समूह विशेष है।** `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` और `CODENAME` आपके ROM का
> वर्णन करते हैं, spoof किए गए डिवाइस का नहीं। ये भेजी गई प्रोफ़ाइल में नहीं हैं और केवल तभी लागू होते हैं
> जब `COPG-VD-Settings.spoof_version` इसकी अनुमति देता है। SDK संख्या कभी ROM की संख्या से ऊपर नहीं जाती,
> क्योंकि इससे फ़ोन softloop करता है। [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap) देखें।

### फ़ील्ड states

| State | कैसे | परिणाम |
|---|---|---|
| Set | `"KEY": "value"` | मान लिखता है। |
| Empty | `"KEY": ""` | एक खाली मान लिखता है। |
| Delete | `"COPG-VD-Delete": [ ... ]` में नाम | फ़ील्ड हटाता है। |
| Skip | key को छोड़ दें | ROM का अपना मान रखता है। |

### DRM

`DRM_SECURITY_LEVEL` (`L1` या `L3`) वह Widevine स्तर है जो `motor_drm` के चालू होने पर रिपोर्ट किया
जाता है।

## `COPG-VD-Settings`

सेटिंग्स जो प्रोफ़ाइल के साथ यात्रा करती हैं, ताकि एक backup आपके चयन ढोए।

| Key | प्रकार / मान | अर्थ |
|---|---|---|
| `resetprop` | bool | क्या डिवाइस-भर resetprop इंजन चलता है। |
| `autoupdate` | bool | क्या `fingerprint-update.sh` प्रति boot एक बार चलता है। डिफ़ॉल्ट चालू। |
| `lang` | भाषा कोड | WebUI में पिछली बार चुनी गई भाषा। |
| `spoof_version` | `never` / `rom` / `force` | Android version समूह कैसे लागू होता है। `never` डिफ़ॉल्ट है। `rom` ऐसा संस्करण लागू करता है जो समान या पुराना हो, चारों फ़ील्ड एक साथ या कोई भी नहीं। `force` संस्करण और कोडनेम को जैसा लिखा है वैसा ही लागू करता है, और इसके लिए उसी फ़ोन के WebUI में दी गई पुष्टि भी ज़रूरी है। SDK कभी ROM के SDK से ऊपर नहीं जाता। |

## `global_fields`

इस सूची में Build फ़ील्ड scoped मोड में भी डिवाइस-भर में लागू होते हैं, ताकि एक मान हर जगह सुसंगत
रहे। इसका उपयोग केवल सुसंगतता-सुरक्षित फ़ील्ड के लिए करें: security patch सामान्य वाला है।
identity या Android version समूह को यहाँ **कभी** न रखें।

```json
"global_fields": ["SECURITY_PATCH"]
```

## मॉड्यूल अपडेटर

स्वयं मॉड्यूल का अपडेटर अपनी सेटिंग्स `/data/adb/COPG-VD/vdlu/config` में रखता है, प्रति पंक्ति एक
`key=value`। **अपडेट** टैब इसे आपके लिए लिखता है।

| Key | डिफ़ॉल्ट | अर्थ |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | हस्ताक्षरित अपडेट फ़ीड कहाँ से पढ़ी जाती है। |
| `channel` | `stable` | रिलीज़ की किस श्रृंखला का अनुसरण करना है। |
| `auto_on_reboot` | `1` | हर boot पर नया संस्करण खोजें। पहले से चल रहा अपडेट हर हाल में पूरा किया जाता है। |
| `auto_on_webui_open` | `1` | WebUI खुलने पर नया संस्करण खोजें। |
| `net_policy` | `any` | स्वचालित जाँच किन नेटवर्क का उपयोग कर सकती है। |
| `boot_retry_minutes` | `1440` | जब तक नेटवर्क उपलब्ध नहीं है, boot कितनी देर तक प्रयास करता रहता है। |
| `profile`, `pubkey_dir`, `key_id` | `hardened`, `keyring`, `vd-2026` | फ़ीड कैसे सत्यापित की जाती है। इन्हें जैसा है वैसा ही रहने दें: सही कुंजी के बिना हर अपडेट अस्वीकार कर दिया जाता है। |

`source`, `channel`, `key_id` या `boot_retry_minutes` में से जो अनुपस्थित हो, उसे boot पर वापस रख दिया जाता है। दोनों
`auto_*` स्विच आपकी पसंद हैं और कभी बहाल नहीं किए जाते।

## उदाहरण

```json
{
  "scope_mode": "playstore",
  "COPG-VD": {
    "BRAND": "google",
    "DEVICE": "tegu",
    "MANUFACTURER": "Google",
    "MODEL": "Pixel 9a",
    "FINGERPRINT": "google/tegu_beta/tegu:CANARY/ZP11.261120.006/17159518:user/release-keys",
    "PRODUCT": "tegu_beta",
    "SECURITY_PATCH": "2026-12-05",
    "FIRST_API_LEVEL": "35",
    "DRM_SECURITY_LEVEL": "L1"
  },
  "motor_drm": false,
  "drm_targets": [],
  "global_fields": ["SECURITY_PATCH"],
  "process_overrides": {},
  "COPG-VD-Settings": { "autoupdate": true, "spoof_version": "never" }
}
```

<!-- doc-footer -->

---

> _यह दस्तावेज़ Claude (Anthropic) से तैयार किया गया है और इसे VD171 द्वारा अनुरक्षित किया जाता है। सुधार और संशोधन का स्वागत है, देखें [CONTRIBUTING.md](CONTRIBUTING.md)।_
