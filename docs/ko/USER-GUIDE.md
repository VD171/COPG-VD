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

> **Languages:** [English](../USER-GUIDE.md) · [العربية](../ar/USER-GUIDE.md) · [Čeština](../cs/USER-GUIDE.md) · [Deutsch](../de/USER-GUIDE.md) · [Español](../es/USER-GUIDE.md) · [فارسی](../fa/USER-GUIDE.md) · [Français](../fr/USER-GUIDE.md) · [हिन्दी](../hi/USER-GUIDE.md) · [Bahasa Indonesia](../id/USER-GUIDE.md) · [Italiano](../it/USER-GUIDE.md) · [日本語](../ja/USER-GUIDE.md) · 한국어 · [Nederlands](../nl/USER-GUIDE.md) · [Polski](../pl/USER-GUIDE.md) · [Português](../pt/USER-GUIDE.md) · [Русский](../ru/USER-GUIDE.md) · [Svenska](../sv/USER-GUIDE.md) · [ไทย](../th/USER-GUIDE.md) · [Türkçe](../tr/USER-GUIDE.md) · [Українська](../uk/USER-GUIDE.md) · [Tiếng Việt](../vi/USER-GUIDE.md) · [中文](../zh/USER-GUIDE.md)

---

# 사용자 가이드

COPG-VD는 디바이스의 fingerprint와 build를 다시 작성하여 선택한 앱이 실제 디바이스 대신 Pixel을
보도록 합니다. 이 가이드는 설치부터 작동하는 설정까지, 그리고 그 과정의 선택지들을 안내합니다.
모든 필드와 값에 대해서는 [CONFIGURATION.md](CONFIGURATION.md)를, 내부 작동 방식에 대해서는
[ARCHITECTURE.md](ARCHITECTURE.md)를 참조하세요.

## 설치

1. KernelSU, APatch 또는 Magisk에서 zip을 플래시하고 재부팅합니다.
2. Zygisk가 활성화되어 있어야 합니다(내장형 또는 ReZygisk / Zygisk Next). Magisk 사용자: Zygisk를 활성화하세요.
3. 모듈은 Pixel 프로파일을 함께 제공하므로, 재부팅 직후 Google Play 스택은 이미 그 Pixel을
   봅니다. 작동하는 fingerprint가 있으면 PlayIntegrityFix나 GooglePhotosUnlimited가 필요하지 않습니다.

모듈을 조작하려면 root 관리자에서 WebUI를 엽니다. Magisk 사용자는
[KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) 또는 [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) 또는 [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases)으로 엽니다. 모든 것은
`/data/adb/COPG-VD/COPG-VD.json`에서 직접 편집할 수도 있습니다.

## 누가 스푸핑을 보는가 (스코프)

`scope_mode`는 어떤 프로세스가 스푸핑된 identity를 받는지 결정합니다. 스코프 모드에서는 identity가
Zygisk에 의해 프로세스별로 전달되며, 전역 속성을 통해 시스템의 나머지 부분으로 **누출되지 않습니다**.

| 모드 | 누가 스푸핑을 받는가 |
|---|---|
| `playstore` (기본값) | Play 스택만: Google Play services, 그 unstable 프로세스, Play Store. |
| `global` | 디바이스 전체: 모든 프로세스. |
| `whitelist` | `scope_whitelist`에 나열된 앱만. |
| `blacklist` | `scope_blacklist`에 있는 것을 제외한 모든 앱. |

`playstore`로 시작하세요. 가장 가벼운 옵션이며, 관련 없는 앱으로부터 스푸핑을
떨어뜨려 놓습니다.

## 엔진

각 엔진은 독립적이며 끌 수 있습니다. Build 필드와 resetprop은 기본적으로 켜져 있고,
속성 후크와 DRM은 꺼져 있습니다.

- **Build 필드 (`motor_jni`)**: 대상 프로세스에서 `android.os.Build.*`를 다시 작성합니다. 이것이
  대부분의 앱이 읽는 것입니다.
- **속성 후크 (`motor_prop_hook`)**: 속성 영역의 clean-room 프로세스별 리맵을 통해 대상 프로세스에
  스푸핑된 시스템 속성을 제시합니다(함수 후크 없음). 기본적으로 꺼져 있습니다: Spoofing 탭에서
  켜세요(`"prop_method": "mmap"`).
- **resetprop**: 시스템 속성을 디바이스 전체에서 그룹별(identity, version, boot 상태, SELinux,
  adb/usb, anti-emulator 및 정리 패스)로 다시 작성합니다. 스코프 모드에서는 identity와 version 그룹이
  디바이스 전체 패스에서 제외됩니다(Zygisk가 프로세스별로 전달), boot, lock, SELinux 그룹은 전역으로
  유지됩니다. `COPG-VD-Settings.resetprop`에서 전환합니다.
- **DRM / Widevine (`motor_drm`, 기본적으로 꺼짐)**: 선택한 Widevine 보안 수준(L1 또는 L3)을 그것을
  읽는 앱에 보고합니다. 아래 DRM 섹션을 참조하세요.

## fingerprint를 최신으로 유지하기

fingerprint는 낡습니다: Google이 factory image를 교체하고, 오래된 것은 서서히 가치를 잃습니다.
`fingerprint-update.sh`는 최신 Google factory image로부터 당신의 것을 최신으로 유지합니다.

- WebUI에서 (도구 탭): **업데이트 확인** 및 **지금 업데이트**.
- 자체적으로, **부팅마다 한 번**: **부팅 시 JSON 자동 업데이트** (기본적으로 켜짐). 백그라운드에서
  실행되며, 부팅 시 보통 wifi가 아직 올라오지 않았기 때문에 약 10분 동안 재시도를 계속하고, 부팅을
  절대 지연시키지 않습니다.
- Build 필드(fingerprint, ID, display, incremental, timestamp, security patch, preview SDK, SDK fingerprint, UUID, host, user)만
  다시 작성합니다. 당신이 커스터마이징한 모든 것은 유지되며, 이전 내용은 `.bak`로 저장됩니다.
- 절대 뒤로 가지 않습니다(더 오래된 upstream build는 거부됨). 다른 Pixel의 프로파일은 정확한
  build로 찾은 해당 프로파일 자체의 채널 안에서 업데이트됩니다. 디바이스나 build가 목록에 없으면
  아무것도 적용하지 않습니다: 다른 프로파일 위의 Pixel fingerprint는 오래된 것보다 나쁩니다.
- `resetprop`는 업데이트 직후 다시 적용되지만, `android.os.Build`는 zygote가 시작될 때 작성되므로
  새 값이 앱에 도달하려면 **재부팅**하세요. 로그: `/data/adb/COPG-VD/update.log`.

<a id="the-android-version-trap"></a>

## Android 버전 함정

제대로 맞추기 가장 어려운 것. `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`은 스푸핑하는
디바이스가 아니라 **당신의 ROM**을 설명합니다. 앱에게 SDK가 framework의 실제보다 최신이라고 말하면
존재하지 않는 API를 호출하게 됩니다: Google의 앱이 충돌하고, 전화기가 재부팅되고, 다시 시작됩니다.
부팅 자체는 완료되므로, boot 로그에 아무것도 남기지 않는 **softloop**입니다.

이 필드들은 제공되는 config에 없으며 updater는 절대 작성하지 않습니다. **Android 버전 스푸핑**
(`COPG-VD-Settings.spoof_version`)이 이것들이 애초에 적용되는지를 결정합니다:

- `never` (기본값): ROM 자체의 버전이 사용됩니다.
- `rom`: 프로파일의 버전이 ROM의 버전과 같거나 더 오래되었을 때 적용합니다. 네 필드는 함께 적용되거나
  전혀 적용되지 않습니다. 그중 하나만 있으면 충분하고 나머지는 채워지며, 서로 맞지 않는 값(SDK 33과
  Android 15)은 거부됩니다.
- `force`: ROM보다 새로운 버전이라도 버전과 코드네임을 프로파일 그대로 적용합니다. 앱이 서로 어긋나는
  값을 알아챌 수 있고, Google의 앱이 충돌할 수 있습니다. 변경할 때까지 계속 켜져 있습니다.

어떤 선택이든 SDK 번호는 절대 ROM의 값을 넘지 않습니다. 기기 탭은 재부팅하기 전에 각 선택이 무엇을
하는지 보여주고, **분석**는 버전이 적용되지 않는 이유를 설명합니다.

**스스로 되돌립니다.** 변경된 버전으로 하는 부팅은 처음 몇 분 동안 시험 상태입니다. 전화기가 softloop에
빠지거나 부팅을 마치지 못하면, 모듈이 `never`로 돌아가고 WebUI가 이를 알려줍니다. 다시 해 보려면 **다시 시도** 버튼을 누르세요.

실제 버전은 `/system/build.prop`에서 읽히며, `getprop`에서는 절대 읽히지 않습니다(그것이 바로 이
모듈이 위조하는 것입니다). `force`는 해당 전화기의 WebUI에서 한 확인도 필요하므로, 오래된 백업을
복원해도 당신 모르게 켜질 수 없습니다.

## DRM / Widevine

기본적으로 꺼짐 (`motor_drm`). 켜져 있으면 선택한 Widevine 수준인 `DRM_SECURITY_LEVEL`(`L1` 또는
`L3`)을 그것을 읽는 앱에 보고합니다.

기본적으로 DRM 스푸핑은 `scope_mode`를 따릅니다. 대신 특정 앱 집합에 적용하려면: 메인 스코프와
독립적으로: `drm_targets`에 나열하세요. 그러면 모듈은 나열된 앱이 메인 스코프 밖에 있더라도 DRM
후크를 위해 **오직** 그 앱에 로드된 상태로 유지됩니다, 비어 있거나 없는 리스트는 스코프를 따른다는
의미입니다. 이것은 스코프 모드(`global`이 아님)가 필요하며, 다음 **재부팅** 시 적용됩니다.

## Analyze: 설정 확인

WebUI의 **분석**(또는 `fingerprint-update.sh analyze`)는 현재 상태의 config를 감사하고 앱이
알려주기 전에 무엇이 잘못되었는지 알려줍니다:

- ROM에 대한 버전 (softloop이 발생할까?),
- 파일이 여전히 파싱되는지(깨진 것은 모듈이 **아무것도** 스푸핑하지 않게 만들고, logcat만이 그것을
  알려줄 것입니다),
- fingerprint가 그 주변 필드와 일치하는지,
- 모듈이 읽지 않는 키, 의심스러운 날짜, 그리고 라이브 속성이 이미 config가 요구하는 것을 담고 있는지.

config를 손으로 편집할 때마다 실행하세요.

## WebUI

선택 사항이지만, 모든 것을 조작하는 쉬운 방법입니다. 여섯 개의 탭:

- **정보**: 모듈 및 버전 정보.
- **기기**: 모든 Build 필드, 상태별로 설정되고 카테고리별로 그룹화됨.
- **Spoofing**: 스코프 모드와 엔진 스위치.
- **시스템**: resetprop 그룹.
- **도구**: 분석, 업데이트 확인, 지금 업데이트, Pixel 프로필 가져오기, 백업 / 복원, 부팅 자동 업데이트,
  실시간 로그, 그리고 진단 보고서(버그 보고서에 유용한 모든 것을 읽고 내보내는 하나의 버튼).
- **업데이트**: 모듈 자체의 업데이트를 여기에서 확인하고 적용합니다.

필요한 모든 것이 모듈 안에 함께 제공되며, 업데이트 기능만 사용할 때 인터넷에 접속합니다.

## 문제 해결

- **앱이 여전히 실제 디바이스를 봅니다.** 스코프를 확인하세요: `playstore`에서는 Play 스택만
  커버됩니다. config가 파싱되는지 확인하세요(분석 실행). 엔진, `drm_targets` 또는 프로파일을
  변경한 후에는 **재부팅**하세요: Zygisk는 zygote가 시작될 때 스코프를 읽습니다.
- **Google Play가 여전히 이전 프로파일을 봅니다.** fingerprint가 최신인지(업데이트 확인) 확인하고,
  `SECURITY_PATCH`가 `global_fields`에 있어 디바이스 전체에서 일관성을 유지하는지 확인하세요. Google
  Play services를 재시작하여 프로파일을 다시 읽게 하세요.
- **버전 스푸핑을 활성화한 후 전화기가 softloop합니다.** 그것은 위의 Android 버전 함정입니다. 모듈이 이를
  알아채고 스스로 `never`로 돌아갑니다. 이전 버전의 모듈에서는 `spoof_version`을 손으로 `never`로 다시
  설정하세요.
- **Magisk에서 WebUI가 열리지 않습니다.** [KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) 또는 [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) 또는 [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases)을 사용하세요.

<!-- doc-footer -->

---

> _이 문서는 Claude (Anthropic)로 생성되었으며 VD171이 유지 관리합니다. 수정 및 개선을 환영합니다. [CONTRIBUTING.md](CONTRIBUTING.md)를 참조하세요._
