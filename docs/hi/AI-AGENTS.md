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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · [Čeština](../cs/AI-AGENTS.md) · [Deutsch](../de/AI-AGENTS.md) · [Español](../es/AI-AGENTS.md) · [فارسی](../fa/AI-AGENTS.md) · [Français](../fr/AI-AGENTS.md) · हिन्दी · [Bahasa Indonesia](../id/AI-AGENTS.md) · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · [Polski](../pl/AI-AGENTS.md) · [Português](../pt/AI-AGENTS.md) · [Русский](../ru/AI-AGENTS.md) · [Svenska](../sv/AI-AGENTS.md) · [ไทย](../th/AI-AGENTS.md) · [Türkçe](../tr/AI-AGENTS.md) · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# एआई एजेंट: नियंत्रण सतह

COPG-VD एआई और एजेंट योगदानकर्ताओं का स्वागत करता है, और पूरा मॉड्यूल बिना इंटरफ़ेस के, WebUI को स्क्रैप किए
बिना, चलाए जाने के लिए बनाया गया है। दो सतहें हैं, और root के रूप में चल रहा एक एजेंट (जैसा WebUI करती है)
दोनों का उपयोग करता है:

1. **कॉन्फ़िग फ़ाइल** `/data/adb/COPG-VD/COPG-VD.json`, सत्य का एकमात्र स्रोत। हर प्रोफ़ाइल फ़ील्ड और हर सेटिंग
   यहीं रहती है, इस फ़ाइल को पढ़ना और लिखना ही वह तरीका है जिससे आप बदलते हैं कि मॉड्यूल क्या स्पूफ़ करता है।
2. **शेल प्रवेश-बिंदु** `fingerprint-update.sh`, प्रोफ़ाइलों की जाँच करने, लागू करने और लाने के लिए स्थिर verb
   वाला एक स्क्रिप्ट।

## कॉन्फ़िग फ़ाइल

`/data/adb/COPG-VD/COPG-VD.json` एक सादा JSON ऑब्जेक्ट है। मॉड्यूल इसे इंजेक्ट किए गए प्रोसेसों से एक समर्पित
SELinux नियम के ज़रिए पढ़ता है जिसे वह स्वयं शिप करता है, इसमें कोई क्रेडेंशियल नहीं होता। एक शिप किया गया उदाहरण
`module/COPG-VD.json.example` में रहता है, जो नवीनतम Google फ़ैक्ट्री इमेज से हर रिलीज़ के साथ ताज़ा होता है।

एजेंट को जिन नियमों का पालन करना चाहिए:

- **स्ट्रिंग केवल दोहरे उद्धरण-चिह्नों का उपयोग करती हैं**, जैसा JSON में होता है।
- **हर फ़ील्ड वैकल्पिक है।** जो फ़ील्ड नहीं दी जाती उसे छोड़ दिया जाता है और ROM का अपना मान बनाए रखा जाता है।
- शीर्ष-स्तरीय कुंजियाँ जो मॉड्यूल को संचालित करती हैं वे हैं `scope_mode`, `scope_whitelist`,
  `scope_blacklist`, `motor_jni`, `motor_prop_hook`, `prop_method`, `motor_drm`, `drm_targets`,
  `global_fields`, `process_overrides`, `resetprop`, `COPG-VD` ऑब्जेक्ट
  (Build फ़ील्ड), एक `COPG-VD-Delete` सूची और एक `COPG-VD-Settings` ऑब्जेक्ट (`resetprop`, `autoupdate`,
  `spoof_version`)। [कॉन्फ़िगरेशन संदर्भ](CONFIGURATION.md) हर एक का दस्तावेज़ीकरण करता है।
- `"spoof_version": "force"` केवल उसी फ़ोन के WebUI में दी गई पुष्टि के साथ काम करता है, ताकि किसी पुराने
  बैकअप को पुनर्स्थापित करना इसे चुपचाप चालू न कर सके। `force` को हाथ से लिखने का कोई असर नहीं होता:
  उपयोगकर्ता से कहें कि वह इसे डिवाइस टैब में चुने।
- `sh /data/adb/modules/COPG-VD/version.sh preview [never|rom|force]` बताता है कि मौजूदा कॉन्फ़िग के साथ कोई
  संस्करण नीति क्या करेगी, बिना कुछ बदले।
- फ़ाइल संपादित करने के बाद, **`analyze`** चलाएँ (नीचे): एक फ़ाइल जो पार्स नहीं होती, मॉड्यूल को **कुछ भी** स्पूफ़
  न करने पर मजबूर कर देती है, और केवल logcat ही यह बताता है।

एक बदली हुई कॉन्फ़िग अगली प्रोसेस शुरुआत पर ऐप्स तक पहुँचती है। `resetprop` द्वारा पहुँचाई गई प्रॉपर्टीज़ को बिना
रीबूट के फिर से लागू किया जा सकता है (`service.sh --props-only`), लेकिन `android.os.Build.*` फ़ील्ड Zygisk
लाइब्रेरी द्वारा तब लिखे जाते हैं जब zygote शुरू होता है, इसलिए इनके ऐप्स तक पहुँचने के लिए **एक रीबूट आवश्यक है**।

## शेल अनुबंध

```
sh /data/adb/modules/COPG-VD/fingerprint-update.sh <verb> [arg]
```

स्क्रिप्ट मनुष्य-पठनीय पंक्तियाँ छापता है, मशीन-पठनीय पंक्तियाँ `status:` से शुरू होती हैं। इसका exit code सफलता
पर `0` और विफलता पर गैर-शून्य होता है।

| Verb | यह क्या करता है | सामान्य आउटपुट |
|---|---|---|
| `check` | स्थापित प्रोफ़ाइल की तुलना नवीनतम अपस्ट्रीम बिल्ड से करता है, कुछ नहीं लिखता। | `status: update-available` \| `status: up-to-date` \| `status: local-newer` \| `status: unknown-build` \| `status: skipped-custom-device` \| `status: no-config` \| `status: failed` |
| `apply` | नवीनतम प्रोफ़ाइल लाता है और उसे कॉन्फ़िग में मिला देता है (केवल Build फ़ील्ड, आपकी अन्य कुंजियाँ संरक्षित रहती हैं)। | `status: applied` \| `status: up-to-date` \| `status: local-newer` \| `status: analyze-red` \| `status: skipped-custom-device` \| `status: unknown-build` \| `status: failed` |
| `analyze` | कॉन्फ़िग की जैसी वह है वैसी जाँच करता है (पार्स, संस्करण बनाम ROM, fingerprint सुसंगति, अज्ञात कुंजियाँ, तारीख़ें, props)। एक रिपोर्ट छापता है और केवल red निष्कर्ष पर ही non-zero के साथ बाहर निकलता है। | एक पाठ रिपोर्ट, फिर `status: analyze-ok` \| `status: analyze-warn` \| `status: analyze-red` |
| `fetch-index` | हस्ताक्षरित डिवाइस इंडेक्स को डाउनलोड और सत्यापित करता है और उसे छापता है (`index.json`)। | इंडेक्स JSON \| `status: sig-failed` \| `status: download-failed` \| `status: bad-index` \| `status: no-downloader` |
| `fetch <path>` | एक डिवाइस का `build.prop` डाउनलोड करता है (पथ इंडेक्स से, उदा. `pixel-9a/latest.prop`) और उसके Build फ़ील्ड कॉन्फ़िग में लिखता है। | `status: fetched` \| `status: no-arg` \| `status: bad-path` \| `status: no-downloader` \| `status: download-failed` \| `status: sig-failed` \| `status: bad-prop` \| `status: map-failed` \| `status: no-config` \| `status: write-failed` |
| `sync-settings` | state/config को पुराने सपाट लेआउट से `/data/adb/COPG-VD/` में माइग्रेट करता है। | - |
| `migrate` | मॉड्यूल संस्करणों के बीच एक-बार की कॉन्फ़िग माइग्रेशन। | `status: migrated` \| `status: nothing-to-migrate` |
| `boot` | प्रति-बूट एक बार की स्वतः-अपडेट, `service.sh` के लिए अभिप्रेत, इंटरैक्टिव उपयोग के लिए नहीं। | `update.status` लिखता है |

हर डाउनलोड उपयोग से पहले सत्यापित किया जाता है (डिवाइस में `curl` मौजूद हो तो उसका उपयोग होता है, अन्यथा busybox `wget` का, जो TLS सत्यापित
नहीं कर सकता), और प्रोफ़ाइल अपडेटर कभी पीछे नहीं जाता: स्थापित बिल्ड से पुराना कोई अपस्ट्रीम बिल्ड अस्वीकार कर
दिया जाता है। फ़ीड इंडेक्स और हर `.prop` एक अलग किया हुआ ed25519 हस्ताक्षर रखते हैं जिसे सामग्री पढ़े जाने से
पहले सत्यापित किया जाता है।

## सामान्य एजेंट प्रवाह

- **प्रोफ़ाइल को ताज़ा रखना:** `check`. यदि `status: update-available`, तो `apply`. फिर नए `Build.*` के ऐप्स
  तक पहुँचने के लिए रीबूट करें।
- **किसी दूसरी Pixel प्रोफ़ाइल पर स्विच करना:** `fetch-index`, इंडेक्स से एक डिवाइस पथ चुनें, `fetch <path>`,
  कॉन्फ़िग के सुसंगत होने की पुष्टि के लिए `analyze` चलाएँ, फिर रीबूट करें।
- **दायरा या कोई engine बदलना:** कॉन्फ़िग फ़ाइल में `scope_mode` (या किसी engine स्विच) को संपादित करें,
  `analyze` चलाएँ, फिर प्रॉपर्टी-पहुँचाए गए बदलावों के लिए `service.sh --props-only`, या Build फ़ील्ड के लिए
  रीबूट करें।

## सुरक्षा रक्षक

- कॉन्फ़िग बदलना या कोई प्रोफ़ाइल लागू करना बदल देता है कि हर लक्षित ऐप क्या देखता है, लिखने से पहले मंशा की
  पुष्टि करें, जैसा WebUI करती है।
- किसी वास्तविक सुसंगति रक्षक को कभी ढीला न करें: SDK हर नीति के तहत असली framework पर सीमित है, निर्माता
  प्रोफ़ाइल के बाकी हिस्से के साथ तालमेल में रहता है, और किसी भिन्न डिवाइस की प्रोफ़ाइल अस्वीकार कर दी जाती है।
  ये जानबूझकर किए गए हैं और इन्हें दरकिनार नहीं किया जाना चाहिए।
- कॉन्फ़िग समर्थित सतह है। WebUI को स्वयं स्क्रैप या स्वचालित न करें।

<!-- doc-footer -->

---

> _यह दस्तावेज़ Claude (Anthropic) से तैयार किया गया है और इसे VD171 द्वारा अनुरक्षित किया जाता है। सुधार और संशोधन का स्वागत है, देखें [CONTRIBUTING.md](CONTRIBUTING.md)।_
