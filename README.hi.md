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

# COPG-VD

<p align="center">
  <img src="images/logo-wordmark.png" alt="COPG-VD" width="320">
</p>

<p align="center">
  <a href="https://github.com/VD171/COPG-VD/releases/latest"><img src="https://img.shields.io/github/v/release/VD171/COPG-VD?label=release&color=2ee89d" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0--or--later-1a7f37" alt="License"></a>
  <a href="https://github.com/VD171/COPG-VD/releases"><img src="https://img.shields.io/github/downloads/VD171/COPG-VD/total?label=downloads&color=8250df" alt="Downloads"></a>
  <a href="https://github.com/VD171/COPG-VD/stargazers"><img src="https://img.shields.io/github/stars/VD171/COPG-VD?color=d29922" alt="Stars"></a>
</p>

<p align="center">
  <b>COPG-VD एक डिवाइस स्पूफर है: यह डिवाइस के fingerprint और build को फिर से लिखता है ताकि ऐप्स असली डिवाइस के बजाय वह डिवाइस देखें जिसे आप चुनते हैं।</b><br>
  यह Zygisk (KernelSU, APatch या Magisk) पर चलता है और, डिफ़ॉल्ट रूप से, स्पूफ के दायरे को Google Play स्टैक तक सीमित रखता है: इसलिए यह PlayIntegrityFix का एक हल्का, अधिक मज़बूत विकल्प है।
</p>

<p align="center">
  <a href="https://github.com/VD171/COPG-VD/releases">Releases</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/hi-Home">Wiki</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/hi-USER-GUIDE">उपयोगकर्ता गाइड</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/hi-CONFIGURATION">कॉन्फ़िगरेशन संदर्भ</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/hi-ARCHITECTURE">आर्किटेक्चर</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/hi-FILE-STRUCTURE">फ़ाइल संरचना</a> ·
  <a href="https://github.com/VD171/COPG-VD/wiki/hi-AI-AGENTS">एआई एजेंट</a> ·
  <a href="https://xdaforums.com/t/COPG-VD.4807698/">XDA thread</a>
</p>

> **Languages:** [English](README.md) · [العربية](README.ar.md) · [Čeština](README.cs.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [فارسی](README.fa.md) · [Français](README.fr.md) · हिन्दी · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [中文](README.zh.md)

<p align="center">
  <img src="docs/screenshots/hi/device.png" width="24%" alt="Device"> <img src="docs/screenshots/hi/spoofing.png" width="24%" alt="Spoofing"> <img src="docs/screenshots/hi/system.png" width="24%" alt="System"> <img src="docs/screenshots/hi/tools.png" width="24%" alt="Tools">
</p>

---

## क्यों

जब कोई ऐप जिस डिवाइस को देखता है वह साफ, प्रमाणित फ़ोन नहीं होता, तो ऐप्स तेज़ी से चलने से मना कर देते हैं, या चुपचाप अपनी गुणवत्ता घटा देते हैं: प्रमाणन जाँचें, DRM स्तर और ऐप-विशिष्ट डिवाइस जाँचें सभी build fingerprint और सिस्टम प्रॉपर्टीज़ को पढ़ती हैं। COPG-VD उस पहचान को फिर से लिखता है ताकि ऐप्स आपके असली डिवाइस के बजाय एक सुसंगत Pixel (या आपके द्वारा कॉन्फ़िगर किया गया कोई भी डिवाइस) देखें। एक काम करते हुए fingerprint के साथ आपको आमतौर पर PlayIntegrityFix या GooglePhotosUnlimited की ज़रूरत नहीं पड़ती: यह एक हल्का, अधिक मज़बूत विकल्प है, और डिफ़ॉल्ट रूप से यह स्पूफ़ के दायरे को Google Play स्टैक तक सीमित रखता है ताकि आपका बाकी सिस्टम अछूता रहे।

## विशेषताएँ

- **दायरा नियंत्रण:** स्पूफ़ की गई पहचान केवल Google Play स्टैक को (डिफ़ॉल्ट), पूरे डिवाइस को, एक whitelist को, या एक blacklist को छोड़कर सब कुछ को पहुँचाएँ। किसी सीमित दायरे वाले मोड में Zygisk पहचान को प्रति प्रोसेस पहुँचाता है, इसलिए यह कभी भी ग्लोबल प्रॉपर्टीज़ के ज़रिए लीक नहीं होती।
- **स्वतंत्र engine:** Build फ़ील्ड (`android.os.Build.*` का एक JNI पुनर्लेखन), प्रति-प्रोसेस एक clean-room property hook (कोई function hook नहीं), समूहबद्ध `resetprop`, और अपनी स्वयं की target सूची के साथ एक वैकल्पिक DRM / Widevine स्तर (L1 या L3)। हर एक को बंद किया जा सकता है।
- **प्रति-फ़ील्ड नियंत्रण:** हर Build फ़ील्ड को सेट, खाली, हटाया या छोड़ा जा सकता है, और उन मानों के लिए एक `global_fields` सूची होती है जिन्हें पूरे डिवाइस में एक समान रहना चाहिए।
- **हमेशा ताज़ा fingerprint:** एक Pixel प्रोफ़ाइल बॉक्स में ही आती है और नवीनतम Google फ़ैक्ट्री इमेज से प्रति बूट एक बार खुद को ताज़ा करती है, आप WebUI से कोई दूसरी Pixel प्रोफ़ाइल भी ला सकते हैं। यह कभी डाउनग्रेड नहीं करती और किसी भिन्न डिवाइस की प्रोफ़ाइल को अस्वीकार करती है।
- **सुरक्षित Android-संस्करण नीति:** SDK को कभी भी आपके असली framework से ऊपर नहीं उठाया जाता (उसे उठाने से फ़ोन केवल softloop करता है), हर नीति के तहत।
- **विश्लेषण करें:** कॉन्फ़िग की आपकी ROM और props के विरुद्ध जाँच करता है और किसी भी असंगति को ऐप्स तक पहुँचने से पहले चिह्नित करता है।
- **WebUI:** सब कुछ चलाने के लिए छह टैब, वे स्थानीय रूप से चलते हैं, और केवल अपडेट सुविधाएँ ही इंटरनेट से संपर्क करती हैं, वह भी जब आप उनका उपयोग करते हैं। कॉन्फ़िग फ़ाइल सभी सेटिंग्स को धारण करती है ताकि वे मॉड्यूल अपडेट के बाद भी बनी रहें।
- **इंक्रीमेंटल स्व-अपडेट (VDLU)** और एक **चार-ABI** नेटिव लाइब्रेरी (arm64-v8a, armeabi-v7a, x86, x86_64)।

## एआई एजेंट

COPG-VD को बिना इंटरफ़ेस के स्क्रिप्ट किया जा सकता है: पूरा मॉड्यूल एक JSON फ़ाइल (`/data/adb/COPG-VD/COPG-VD.json`) और एक एकल शेल प्रवेश-बिंदु, `fingerprint-update.sh`, द्वारा चलाया जाता है, जिसमें स्थिर verb होते हैं (`check`, `apply`, `analyze`, `fetch-index`, `fetch <path>` और भी)। root के रूप में चल रहा एक एजेंट कॉन्फ़िग को पढ़ और लिख सकता है और हर वह क्रिया चला सकता है जो WebUI कर सकती है, बिना WebUI को स्क्रैप किए। देखें [docs/AI-AGENTS.md](docs/hi/AI-AGENTS.md)। AI से आई पैच किसी भी अन्य की तरह उसी समीक्षा-मानक पर रखी जाती हैं।

## इंस्टॉल

KernelSU, APatch या Magisk में zip को फ़्लैश करें और रीबूट करें। शिप की गई Pixel प्रोफ़ाइल तुरंत लक्षित ऐप्स को स्पूफ़ कर दी जाती है। इंस्टॉलर एक `.sha256` अखंडता गेट चलाता है और किसी भ्रष्ट या अधूरे zip पर रुक जाता है (और जहाँ कोई checksum उपकरण मौजूद नहीं है वहाँ सुरक्षित रूप से छोड़ देता है)। इसके लिए KernelSU, APatch या Magisk के माध्यम से Zygisk और root आवश्यक है।

## सुरक्षा

स्पूफ़ केवल उपयोगकर्ता-पक्ष पर है: COPG-VD कभी भी SDK को आपके असली framework से ऊपर नहीं उठाता, निर्माता को प्रोफ़ाइल के बाकी हिस्से के साथ सुसंगत रखता है, और असली संस्करण को `/system/build.prop` से पढ़ता है, कभी भी उन प्रॉपर्टीज़ से नहीं जिन्हें वह झुठलाता है। स्व-अपडेटर को एक वैध ed25519 हस्ताक्षर चाहिए और वह डाउनग्रेड को अस्वीकार करता है, उन वैकल्पिक अपडेट fetch के अलावा, WebUI कोई नेटवर्क अनुरोध नहीं करती। समस्याओं की रिपोर्ट [SECURITY.md](docs/hi/SECURITY.md) के अनुसार करें।

## बिल्ड

हमेशा release, कभी debug नहीं। नेटिव लाइब्रेरी और स्कोप हेल्पर को CI में सभी चार ABI के लिए बनाया जाता है, release वर्कफ़्लो फ़्लैश-योग्य zip को इकट्ठा करता है, प्रति-फ़ाइल `.sha256` साथी लिखता है, हस्ताक्षरित VDLU बेसलाइन को फिर से उत्पन्न करता है और `github-actions[bot]` के रूप में प्रकाशित करता है। देखें [CONTRIBUTING.md](docs/hi/CONTRIBUTING.md)।

## इसका उपयोग कैसे करें?
मॉड्यूल इंस्टॉल करें, रिबूट करें, और शामिल किया गया प्रोफ़ाइल (एक Pixel) लक्षित ऐप्स के लिए स्पूफ हो जाता है। एक काम करने वाले fingerprint के साथ आपको PlayIntegrityFix या GooglePhotosUnlimited की ज़रूरत नहीं है।  
सब कुछ `/data/adb/COPG-VD/COPG-VD.json` में, या WebUI से कॉन्फ़िगर किया जाता है। सभी फ़ील्ड वैकल्पिक (OPTIONAL) हैं: जो फ़ील्ड प्रदान नहीं की जाती उसे छोड़ दिया जाता है।  

### Scope: स्पूफ कौन देखता है
`scope_mode` तय करता है कि किन प्रक्रियाओं को स्पूफ की गई पहचान मिलती है। सीमित दायरे वाले मोड में पहचान Zygisk द्वारा प्रति प्रक्रिया पहुँचाई जाती है और ग्लोबल प्रॉपर्टीज़ के माध्यम से बाकी सिस्टम को लीक नहीं होती।  
* **Google Play** (`playstore`, डिफ़ॉल्ट): केवल Play स्टैक (Google Play services, इसकी unstable प्रक्रिया और Play Store)।  
* **Global**: पूरा डिवाइस, हर प्रक्रिया इसे देखती है।  
* **श्वेतसूची**: केवल `scope_whitelist` में मौजूद ऐप्स।  
* **कालीसूची**: `scope_blacklist` में मौजूद ऐप्स को छोड़कर हर ऐप।  

### Engines: स्पूफ कैसे पहुँचाया जाता है
हर एक स्वतंत्र है और इसे बंद किया जा सकता है:  
* **Build फ़ील्ड (JNI)**: लक्षित प्रक्रियाओं में `android.os.Build.*` को फिर से लिखता है।  
* **प्रॉपर्टी हुक**: लक्षित प्रक्रियाओं को स्पूफ की गई सिस्टम प्रॉपर्टीज़ प्रस्तुत करता है (प्रॉपर्टी क्षेत्र का प्रति-प्रक्रिया clean-room रीमैप, बिना किसी फ़ंक्शन hook के)।  
* **resetprop**: सिस्टम प्रॉपर्टीज़ को फिर से लिखता है, समूह के अनुसार प्रबंधित: identity, version, boot state, SELinux, adb/usb, anti-emulator और एक cleanup पास। सीमित दायरे वाले मोड में identity और version समूह पूरे-डिवाइस वाले resetprop से बाहर रहते हैं (Zygisk उन्हें प्रति प्रक्रिया पहुँचाता है), boot/lock/SELinux समूह ग्लोबल रहते हैं।  
* **DRM / Widevine** (डिफ़ॉल्ट रूप से बंद): इसे पढ़ने वाले ऐप्स को एक चुना हुआ Widevine सुरक्षा स्तर, L1 या L3, रिपोर्ट करता है। डिफ़ॉल्ट रूप से यह ऊपर दिए गए दायरे का पालन करता है, DRM स्पूफ को **केवल** उन ऐप्स पर लागू करने के लिए `drm_targets` (ऐप्स की एक सूची) सेट करें, `scope_mode` से स्वतंत्र: मॉड्यूल केवल DRM hook के लिए एक सूचीबद्ध ऐप में लोड रहता है, भले ही वह ऐप मुख्य दायरे से बाहर हो। खाली या अनुपस्थित होने का अर्थ है दायरे का पालन करना। (एक सीमित दायरे वाला मोड आवश्यक है, Global नहीं।)  

### Fields: सेट, खाली, डिलीट या छोड़ना
`COPG-VD` ऑब्जेक्ट के भीतर हर Build फ़ील्ड की चार अवस्थाएँ होती हैं:  
* **Set**: `"KEY": "value"` मान लिखता है।  
* **Empty**: `"KEY": ""` एक खाली मान लिखता है।  
* **Delete**: इसे हटाने के लिए कुंजी को एक टॉप-लेवल `"COPG-VD-Delete": [ ... ]` में सूचीबद्ध करें (एक Build फ़ील्ड null हो जाती है, एक प्रॉपर्टी `resetprop --delete` से हटा दी जाती है)।  
* **Skip**: कुंजी को पूरी तरह छोड़ दें, ROM का अपना मान बनाए रखा जाता है।  

एक `"global_fields": [ ... ]` सूची नामित Build फ़ील्ड को सीमित दायरे वाले मोड में भी पूरे-डिवाइस पर लागू करती है, ताकि एक मान हर जगह सुसंगत रहे: केवल सुसंगतता-सुरक्षित फ़ील्ड के लिए (उदाहरण के लिए security patch), कभी identity नहीं और कभी Android version समूह नहीं।  

### उदाहरण JSON कॉन्फ़िग फ़ाइल
`/data/adb/COPG-VD/COPG-VD.json`
```json
{
  "Instructions": "All fields are OPTIONAL and skipped if not provided. Use strings in double quotes only.",
  "Strings extracted from": "https://dl.google.com/developers/android/CANARY/images/factory/tegu_beta-zp11.261120.006-factory-fecd7c6d.zip",
  "scope_mode": "playstore",
  "motor_drm": false,
  "drm_targets": [],
  "global_fields": ["SECURITY_PATCH"],
  "process_overrides": {},
  "COPG-VD": {
    "BRAND": "google",
    "DEVICE": "tegu",
    "MANUFACTURER": "Google",
    "MODEL": "Pixel 9a",
    "FINGERPRINT": "google/tegu_beta/tegu:CANARY/ZP11.261120.006/17159518:user/release-keys",
    "PRODUCT": "tegu_beta",
    "BOOTLOADER": "unknown",
    "BOARD": "tegu",
    "HARDWARE": "tegu",
    "DISPLAY": "ZP11.261120.006",
    "ID": "ZP11.261120.006",
    "HOST": "c0cd3b326a6e",
    "INCREMENTAL": "17159518",
    "TIMESTAMP": "1796765702",
    "PREVIEW_SDK": "20261209",
    "USER": "android-build",
    "SDK_FINGERPRINT": "1f10a21c9358f4c23597cb994cf38e91",
    "UUID": "IHlS4O_rTD7P4bghTnYk2tP3g5UhG0hIbcn711vmdMg",
    "SECURITY_PATCH": "2026-12-05",
    "FIRST_API_LEVEL": "35",
    "DRM_SECURITY_LEVEL": "L1"
  }
}
```
सुनिश्चित करें कि स्ट्रिंग्स केवल डबल-कोट्स में ही उपयोग करें।  
ऊपर का ब्लॉक और `module/COPG-VD.json.example` हर रिलीज़ के साथ, सीधे नवीनतम Google फ़ैक्टरी इमेज से अपडेट किए जाते हैं।  

### फिंगरप्रिंट को ताज़ा रखना
`fingerprint-update.sh` उस फ़ाइल को खींचता है और आपकी कॉन्फ़िग को अपडेट करता है, WebUI से (**अपडेट जाँचें** / **अभी अपडेट करें**) या स्वयं **प्रति बूट एक बार** (**बूट पर JSON स्वतः अपडेट करें**, डिफ़ॉल्ट रूप से चालू)।  
* `/data/adb/COPG-VD/COPG-VD.json` को यथास्थान अपडेट किया जाता है, और पिछली सामग्री को उसके बगल में `COPG-VD.json.bak` के रूप में रखा जाता है।  
* केवल बिल्ड फ़ील्ड ही फिर से लिखी जाती हैं (fingerprint, ID, display, incremental, timestamp, security patch, preview SDK, SDK fingerprint, UUID, host, user)। आपके द्वारा कस्टमाइज़ किया गया बाकी सब कुछ सुरक्षित रहता है: अतिरिक्त कुंजियाँ, `scope_mode`, `BOOTLOADER`/`BOARD`/`HARDWARE`, अन्य ऑब्जेक्ट, कुंजी क्रम और फ़ॉर्मेटिंग।  
* यह कभी पीछे नहीं जाता: इंस्टॉल किए गए से पुराना अपस्ट्रीम बिल्ड अस्वीकार कर दिया जाता है। यह सामान्य है (रिपॉजिटरी उस कॉन्फ़िग से पीछे रह सकती है जिसे आपने हाथ से अपडेट किया है)। डाउनलोड के लिए `curl` का उपयोग होता है जब डिवाइस में वह मौजूद हो, अन्यथा रूट मैनेजर के busybox `wget` का, जो TLS प्रमाणपत्रों को सत्यापित नहीं कर सकता: इसीलिए डाउनलोड की गई हर चीज़ के साथ एक हस्ताक्षर होता है जिसे सबसे पहले जाँचा जाता है, और हर मान उपयोग से पहले सत्यापित किया जाता है।  
* यदि आपका प्रोफ़ाइल **कोई अन्य Pixel** है, तो उसे उसके अपने चैनल के भीतर अपडेट किया जाता है, जो उसके सटीक बिल्ड से ढूँढा जाता है। यदि डिवाइस या बिल्ड सूची में नहीं है (अलग `BRAND`/`DEVICE`/`MANUFACTURER`/`MODEL`/`PRODUCT`), तो कुछ भी लागू नहीं होता: किसी अन्य प्रोफ़ाइल पर एक Pixel fingerprint पुराने fingerprint से भी बदतर है।  
* बूट पर यह पृष्ठभूमि में चलता है और लगभग 10 मिनट तक पुनः प्रयास करता रहता है, क्योंकि बूट समाप्त होने पर आमतौर पर wifi अभी चालू नहीं होता। यह कभी बूट में देरी नहीं करता।  
* अपडेट के ठीक बाद `resetprop` फिर से लागू किया जाता है, लेकिन `android.os.Build` को zygote के शुरू होने पर zygisk मॉड्यूल द्वारा लिखा जाता है: नए मानों को ऐप्स तक पहुँचाने के लिए **रिबूट करें**।  
* लॉग `/data/adb/COPG-VD/update.log` पर।  

### Android संस्करण
`ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` और `CODENAME` **आपकी ROM** का वर्णन करते हैं, स्पूफ किए जा रहे डिवाइस का नहीं, इसलिए डिफ़ॉल्ट रूप से उन्हें बदला नहीं जाता। अगर आप चाहते हैं कि ऐप्स को कोई दूसरा संस्करण दिखे, तो इसका फ़ैसला आप **डिवाइस** टैब में **Android संस्करण स्पूफ करें** से करते हैं, जो रिबूट से पहले ही दिखा देता है कि हर विकल्प क्या करेगा।  
* वे भेजी गई कॉन्फ़िग में नहीं हैं और अपडेटर उन्हें कभी नहीं लिखता।  
* विकल्प:  
  * **कभी नहीं** (डिफ़ॉल्ट): ROM का अपना संस्करण उपयोग किया जाता है।  
  * **इस ROM तक**: प्रोफ़ाइल का संस्करण, जब वह समान या पुराना हो। संस्करण, SDK और कोडनेम एक साथ लागू होते हैं या बिल्कुल नहीं: इनमें से एक ही काफ़ी है और बाकी अपने आप भर दिए जाते हैं, और जो मान आपस में मेल नहीं खाते उन्हें अस्वीकार कर दिया जाता है।  
  * **बाध्य करें**: संस्करण और कोडनेम ठीक वैसे ही जैसे प्रोफ़ाइल में हैं, चाहे वे आपकी ROM से नए हों। ऐप्स आपस में मेल न खाने वाले मानों को पकड़ सकते हैं, और Google के ऐप्स क्रैश हो सकते हैं। जब तक आप इसे न बदलें, यह चालू रहता है।  
* **SDK संख्या कभी असली से ऊपर नहीं जाती**, विकल्प चाहे जो भी हो: ऐसा होने पर ऐप्स ऐसी API कॉल करेंगे जो मौजूद ही नहीं हैं, Google के ऐप्स क्रैश होंगे, और फ़ोन बार-बार रीस्टार्ट होता रहेगा (एक **softloop**)।  
* **यह अपने आप वापस हो जाता है।** अगर बदले हुए संस्करण के साथ फ़ोन softloop करे या पूरी तरह शुरू न हो पाए, तो मॉड्यूल वापस **कभी नहीं** पर चला जाता है और WebUI यह बता देता है। फिर से कोशिश करने के लिए **पुनः प्रयास करें** पर टैप करें।  
* वास्तविक संस्करण `/system/build.prop` से पढ़ा जाता है, कभी `getprop` से नहीं: यही तो वह चीज़ है जिसे यह मॉड्यूल गलत बनाता है।  

### विश्लेषण करें
WebUI में **विश्लेषण करें** (या `fingerprint-update.sh analyze`) कॉन्फ़िग को उसकी मौजूदा स्थिति में ऑडिट करता है: ROM के मुकाबले संस्करण, क्या फ़ाइल अभी भी पार्स होती है (एक टूटी हुई फ़ाइल मॉड्यूल को **कुछ भी** स्पूफ न करने पर मजबूर करती है, और केवल logcat ही यह बताता है), क्या fingerprint अपने आस-पास के फ़ील्ड से मेल खाता है, वे कुंजियाँ जिन्हें मॉड्यूल नहीं पढ़ता, तारीखें, और क्या props पहले से ही वही धारण करते हैं जो कॉन्फ़िग माँगती है।  

### WebUI
WebUI वैकल्पिक है (सब कुछ सीधे JSON कॉन्फ़िग में संपादित किया जा सकता है) लेकिन यह मॉड्यूल को चलाने का आसान तरीका है। इसमें छह टैब हैं: **परिचय**, **डिवाइस** (हर फ़ील्ड, प्रति अवस्था सेट, श्रेणी के अनुसार समूहीकृत), **Spoofing** (scope और engines), **सिस्टम** (resetprop समूह), **उपकरण** (विश्लेषण करें, अपडेट जाँचें, अभी अपडेट करें, Pixel प्रोफ़ाइल प्राप्त करें, Backup/Restore, बूट ऑटो-अपडेट, लाइव लॉग और निदान) और **अपडेट** (मॉड्यूल के अपने अपडेट)। इसे जो कुछ चाहिए वह सब मॉड्यूल के भीतर शामिल है, केवल इसकी अपडेट सुविधाएँ ही इंटरनेट से संपर्क करती हैं, वह भी जब आप उनका उपयोग करते हैं।  
यदि आप Magisk उपयोगकर्ता हैं, तो KOW द्वारा KsuWebUI का उपयोग करें (https://github.com/KOWX712/KsuWebUIStandalone/releases)। आप MMRL द्वारा WebUI-X Portable का भी उपयोग कर सकते हैं (https://github.com/MMRLApp/WebUI-X-Portable/releases) या STingerLab-SN (https://github.com/dnascorpionofficial/STingerLab-SN/releases)।  

### कॉन्फ़िग में सेटिंग्स
`COPG-VD.json` अपनी सेटिंग्स को प्रोफ़ाइल के साथ ही रखता है, ताकि आपकी पसंद बैकअप के साथ यात्रा करें और हाथ से संपादित की जा सकें: `scope_mode`, engine स्विच, resetprop समूह, `global_fields`, और एक `COPG-VD-Settings` ऑब्जेक्ट (`resetprop`, `autoupdate`, `spoof_version`)। सब कुछ इसी एक फ़ाइल में रहता है: बूट स्क्रिप्ट और WebUI सेटिंग्स को सीधे इसी से पढ़ते हैं, इसलिए आपकी पसंद मॉड्यूल अपडेट के बाद भी बनी रहती है। `"spoof_version": "force"` के लिए उसी फ़ोन के WebUI में दी गई पुष्टि भी ज़रूरी है, इसलिए एक पुराना बैकअप रीस्टोर करने से यह आपकी जानकारी के बिना चालू नहीं हो सकता।  

## इंक्रीमेंटल अपडेट (VDLU)

COPG-VD के साथ **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate) (VDLU)** इंजन आता है (`module/vdlu/` में वेंडर किया गया): मॉड्यूल पूरा `.zip` दोबारा डाउनलोड करने के बजाय केवल बदली हुई फ़ाइलों को लाकर खुद को अपडेट करता है (कंटेंट-एड्रेस्ड ब्लॉब्स + एक हस्ताक्षरित `manifest.json`)। **Hardened** प्रोफ़ाइल: ed25519 हस्ताक्षर अनिवार्य है और डाउनग्रेड अवरुद्ध हैं, पूरा `.zip` फ़ॉलबैक के रूप में मान्य रहता है।

- **`vdlu/`** (zip में शामिल): `update.sh` (इंजन) + `vdlu-verify` + `config.default` + `keyring/` (सार्वजनिक कुंजी)।
- **स्थिति** `/data/adb/COPG-VD/vdlu/` में (config/journal/blobs/staged/rollback), मॉड्यूल के बाहर, रीफ़्लैश के बाद भी बनी रहती है।
- **बूट ट्रिगर:** `post-fs-data.sh`, zygote से पहले, COPG-VD में `zygisk/*.so` + `sepolicy.rule` (REBOOT-hard) है, इसलिए नई `.so` को zygote द्वारा मैप करने से पहले तैयार और बदल दिया जाता है।
- **WebUI:** एक **अपडेट** पैनल (`webroot/vdlu.js`) जिसमें प्रोग्रेस टोस्ट और रद्द करने का विकल्प है।
- **रिलीज़:** `module/vdlu/RELEASE.md` देखें (`vdlu-pack` + `vdlu-sign`, manifest को संग्रहित करता है, `vdlu-gc` अनाथ ब्लॉब्स हटाता है, बैच में Pages पुश)।

<!-- vd-docs -->
## दस्तावेज़ीकरण

- **[Wiki](https://github.com/VD171/COPG-VD/wiki/hi-Home)**: पूरा दस्तावेज़ीकरण, ऑनलाइन देखने योग्य।
- **[उपयोगकर्ता गाइड](https://github.com/VD171/COPG-VD/wiki/hi-USER-GUIDE)**: इंस्टॉल करना, WebUI, और रोज़मर्रा का उपयोग।
- **[कॉन्फ़िगरेशन संदर्भ](https://github.com/VD171/COPG-VD/wiki/hi-CONFIGURATION)**: कॉन्फ़िग फ़ाइल की हर सेटिंग और वह क्या करती है।
- **[आर्किटेक्चर](https://github.com/VD171/COPG-VD/wiki/hi-ARCHITECTURE)** और **[फ़ाइल संरचना](https://github.com/VD171/COPG-VD/wiki/hi-FILE-STRUCTURE)**: स्पूफिंग कैसे काम करती है और सब कुछ कहाँ है।
- **[एआई एजेंट](https://github.com/VD171/COPG-VD/wiki/hi-AI-AGENTS)**: कॉन्फ़िग और अपडेटर को बिना इंटरफ़ेस के चलाएँ।

<!-- /vd-docs -->

## यह भी देखें

- **[VDBackup](https://github.com/VD171/VD-Backup)**: root के रूप में पूरा ऐप और डेटा बैकअप और रिस्टोर, पूरी तरह एक WebUI से संचालित।
- **[VDdropbear](https://github.com/VD171/VD-dropbear)**: एक स्वतंत्र, root युक्त SSH डीमन (Dropbear)।
- **[VDGoogle](https://github.com/VD171/VD-Google)**: आपकी Google सेवाएँ (RCS, Wallet, Play Integrity प्रमाणन), आपके डिवाइस पर root के ज़रिए पढ़ी जाती हैं।
- **[VDInstaller](https://github.com/VD171/VD-Installer)**: सिंगल, बैच और स्प्लिट APKs के लिए एक सहज root साइडलोड इंस्टॉलर, जिसमें Play Protect वेरिफायर टॉगल और इंस्टॉल-सोर्स स्पूफिंग है।
- **[VDInfos](https://github.com/VD171/VD-Infos)**: एक डिवाइस मेथड डिबगर जो हर आइटम को उसे पढ़ सकने वाले हर मेथड से पढ़ता है और उन्हें आमने-सामने रखकर तुलना करता है।
- **[VDLiveUpdate](https://github.com/VD171/VDLiveUpdate)**: KernelSU, APatch और Magisk मॉड्यूल में एम्बेडेड एक फ्लैशलेस, वृद्धिशील सेल्फ-अपडेट इंजन।
- **[VDModules](https://github.com/VD171/VD-Modules)**: VD171 के Android इकोसिस्टम का घर और कैटलॉग।
- **[@VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)**: Pixel `build.prop` फ़िंगरप्रिंट का एक डेटासेट ([@T3SL4](https://github.com/0x11DFE) का फ़ोर्क)।
- **[@VictorGabriel7Dev/mtproto-store](https://github.com/VictorGabriel7Dev/mtproto-store)**: एक छोटे Go CLI से Telegram को ऑब्जेक्ट स्टोर के रूप में उपयोग करें।

## संपर्क

- https://vd171.ru
- https://vd.priv8.ru
- https://vd171.github.io/VD-Modules/
- **Telegram:** @VD_Priv8 https://t.me/VD_Priv8
- **Channel:** @Priv8_VD https://t.me/Priv8_VD
- **Discord:** @VD.Priv8 https://discord.com/users/1296831918989639721
- **E-mail:** vd.priv8@pm.me
- **XDA-Developers:** @VD171 https://xdaforums.com/m/vd171.4699873/
- **XDA thread:** https://xdaforums.com/t/COPG-VD.4807698/
- **GitHub:** @VD171 https://github.com/VD171

## लाइसेंस

**AGPL-3.0-or-later**: [LICENSE](LICENSE) देखें। COPG-VD, AlirezaParsi के मूल COPG (Apache-2.0) का VD171 द्वारा किया गया एक fork है, जिसे GNU AGPL-3.0-or-later के तहत पुनः लाइसेंस किया गया है। नेटवर्क कॉपीलेफ्ट: यदि आप कोई संशोधित संस्करण चलाते हैं, सेवा के रूप में भी, तो आपको उसका स्रोत कोड उपलब्ध कराना होगा। तृतीय-पक्ष घटकों का श्रेय यहाँ दिया गया है: [NOTICE](NOTICE.md)

## ट्रेडमार्क

COPG-VD एक स्वतंत्र, अनौपचारिक परियोजना है। यह Google LLC से संबद्ध, समर्थित या प्रायोजित नहीं है। "Google", "Google Play", "Pixel", "Android" और संबंधित नाम तथा लोगो Google LLC के ट्रेडमार्क हैं। COPG-VD पूरी तरह आपके डिवाइस पर चलता है।

## टैग

`Zygisk` `KernelSU` `APatch` `Magisk` `device-spoofing` `fingerprint` `PlayIntegrityFix` `Pixel` `build.prop` `resetprop` `root` `Android` `COPG-VD`

---

📣 **अपडेट के लिए चैनल से जुड़ें:** @Priv8_VD https://t.me/Priv8_VD
