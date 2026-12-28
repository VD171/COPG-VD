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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · [Čeština](../cs/CONFIGURATION.md) · [Deutsch](../de/CONFIGURATION.md) · [Español](../es/CONFIGURATION.md) · [فارسی](../fa/CONFIGURATION.md) · [Français](../fr/CONFIGURATION.md) · [हिन्दी](../hi/CONFIGURATION.md) · [Bahasa Indonesia](../id/CONFIGURATION.md) · [Italiano](../it/CONFIGURATION.md) · [日本語](../ja/CONFIGURATION.md) · 한국어 · [Nederlands](../nl/CONFIGURATION.md) · [Polski](../pl/CONFIGURATION.md) · [Português](../pt/CONFIGURATION.md) · [Русский](../ru/CONFIGURATION.md) · [Svenska](../sv/CONFIGURATION.md) · [ไทย](../th/CONFIGURATION.md) · [Türkçe](../tr/CONFIGURATION.md) · [Українська](../uk/CONFIGURATION.md) · [Tiếng Việt](../vi/CONFIGURATION.md) · [中文](../zh/CONFIGURATION.md)

---

# 설정 레퍼런스

모듈 전체는 하나의 파일 `/data/adb/COPG-VD/COPG-VD.json`으로 구동됩니다. WebUI가 당신을 위해 그것을
작성하지만, 손으로 편집할 수 있습니다. 제공되는 예시는 `module/COPG-VD.json.example`에 있습니다.
이것이 유일한 신뢰 출처입니다. 모듈 디렉터리 아래의 사본은 마지막 부팅이 적용한 내용의 기록일 뿐입니다.
이전 버전에서 `/data/adb/COPG-VD.json`에 남은 설정은 이 디렉터리로 자동으로 이동됩니다.
모듈 자신의 로그와 상태(`update.log`, `update.state`,
`version.state`)와 모듈 업데이터의 폴더(`vdlu/`)도 여기에 존재합니다.

규칙:

- **문자열은 큰따옴표만 사용합니다** (JSON처럼).
- **모든 필드는 선택 사항입니다.** 제공되지 않은 필드는 건너뛰어지고 ROM 자체의 값이 유지됩니다.
- 손으로 편집한 후에는 **분석**를 실행하세요: 파싱되지 않는 파일은 모듈이 **아무것도** 스푸핑하지
  않게 만들고, logcat만이 그것을 알려줍니다.

## 최상위 키

| 키 | 타입 | 의미 |
|---|---|---|
| `scope_mode` | string | `playstore` (기본값), `global`, `whitelist` 또는 `blacklist`. [USER-GUIDE.md](USER-GUIDE.md)를 참조하세요. |
| `scope_whitelist` | array | `scope_mode`가 `whitelist`일 때 스푸핑을 받는 패키지. |
| `scope_blacklist` | array | `scope_mode`가 `blacklist`일 때 제외되는 패키지. |
| `scope_playstore_targets` | array | `scope_mode`가 `playstore`일 때 스푸핑을 받는 프로세스. 비어 있거나 없으면 Google Play 서비스, 그 unstable 프로세스, Play 스토어를 뜻합니다. |
| `COPG-VD` | object | 프로파일: 제시할 Build 필드(아래 참조). |
| `COPG-VD-Delete` | array | 설정이 아니라 제거할 필드 이름(Build 필드는 null이 됨, 속성은 `resetprop --delete`로 제거됨). |
| `COPG-VD-Settings` | object | 프로파일과 함께 이동하는 모듈 설정(아래 참조). |
| `motor_jni` | bool | Build 필드 엔진(`android.os.Build.*`를 다시 작성). 기본값 `true`. |
| `motor_prop_hook` | bool | 프로세스별 속성 엔진(clean-room 속성 리맵). `prop_method`가 `mmap`일 때만 동작합니다. |
| `prop_method` | string | `off`(기본값) 또는 `mmap`. `off`이면 속성 엔진은 아무것도 하지 않습니다. |
| `resetprop` | object | 디바이스 전체 속성 그룹: `{ "enabled": true, "grupos": { "identity": true } }`. 그룹은 `identity`, `version`, `boot_state`, `selinux_bootmode`, `adb_usb`, `anti_emulator`, `cleanup`입니다. 생략한 그룹은 켜져 있습니다. |
| `motor_drm` | bool | DRM / Widevine 엔진. 기본값 `false`. |
| `drm_targets` | array | `scope_mode`와 관계없이 DRM 스푸핑을 받는 앱. 비어 있음 = 스코프를 따름. |
| `global_fields` | array | 스코프 모드에서도 디바이스 전체에 적용되는 Build 필드. 일관성에 안전한 필드만. |
| `process_overrides` | object | 프로세스별 필드 오버라이드: `{ "process.name": { "FIELD": "value" } }`. 항목 하나는 그 앱의 하위 프로세스에도 적용됩니다. |
| `verbose_logs` | bool | 디버깅용 추가 logcat 세부 정보. 기본값 `false`. |

## `COPG-VD` 프로파일 객체

각 항목은 대상 프로세스에 제시되는 디바이스 필드입니다. 일반적인 것들:

| 그룹 | 필드 |
|---|---|
| Identity | `BRAND`, `DEVICE`, `MANUFACTURER`, `MODEL`, `PRODUCT`, `FINGERPRINT`, `BOARD`, `HARDWARE` |
| Build id | `DISPLAY`, `ID`, `INCREMENTAL`, `TIMESTAMP`, `HOST`, `USER`, `BOOTLOADER`, `ODM_SKU`, `SKU` |
| Attestation | `SECURITY_PATCH`, `FIRST_API_LEVEL`, `UUID`, `SDK_FINGERPRINT` |
| Version (특별) | `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`, `PREVIEW_SDK` |

`*_FOR_ATTESTATION` Build 필드(`BRAND_FOR_ATTESTATION`, `DEVICE_FOR_ATTESTATION`,
`MANUFACTURER_FOR_ATTESTATION`, `MODEL_FOR_ATTESTATION`, `PRODUCT_FOR_ATTESTATION`)는 독립된 키가
아닙니다: 항상 일반 필드를 그대로 따르므로 둘이 어긋나는 일이 없습니다. `TYPE`과 `TAGS`는
항상 `user`와 `release-keys`로 제시됩니다.

> **version 그룹은 특별합니다.** `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`은 스푸핑하는
> 디바이스가 아니라 당신의 ROM을 설명합니다. 이것들은 제공되는 프로파일에 없으며
> `COPG-VD-Settings.spoof_version`이 허용할 때만 적용됩니다. SDK 번호는 절대 ROM의 값을 넘지 않습니다.
> 넘으면 전화기가 softloop하기 때문입니다. [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap)를
> 참조하세요.

### 필드 상태

| 상태 | 방법 | 결과 |
|---|---|---|
| Set | `"KEY": "value"` | 값을 작성합니다. |
| 비움 | `"KEY": ""` | 빈 값을 작성합니다. |
| Delete | `"COPG-VD-Delete": [ ... ]`의 이름 | 필드를 제거합니다. |
| 건너뛰기 | 키를 생략 | ROM 자체의 값을 유지합니다. |

### DRM

`DRM_SECURITY_LEVEL`(`L1` 또는 `L3`)은 `motor_drm`이 켜져 있을 때 보고되는 Widevine 수준입니다.

## `COPG-VD-Settings`

프로파일과 함께 이동하는 설정으로, 백업이 당신의 선택을 가지고 갑니다.

| 키 | 타입 / 값 | 의미 |
|---|---|---|
| `resetprop` | bool | 디바이스 전체 resetprop 엔진이 실행되는지 여부. |
| `autoupdate` | bool | `fingerprint-update.sh`가 부팅마다 한 번 실행되는지 여부. 기본적으로 켜짐. |
| `lang` | 언어 코드 | WebUI에서 마지막으로 선택한 언어. |
| `spoof_version` | `never` / `rom` / `force` | Android version 그룹이 적용되는 방식. `never`가 기본값. `rom`은 같거나 더 오래된 버전을 적용하며, 네 필드가 모두 함께 적용되거나 하나도 적용되지 않습니다. `force`는 버전과 코드네임을 적힌 그대로 적용하며, 해당 전화기의 WebUI에서 한 확인도 필요합니다. SDK는 절대 ROM의 값을 넘지 않습니다. |

## `global_fields`

이 리스트의 Build 필드는 스코프 모드에서도 디바이스 전체에 적용되어 값을 어디서나 일관되게
유지합니다. 일관성에 안전한 필드에만 사용하세요: security patch가 일반적인 것입니다. identity나
Android version 그룹을 여기에 **절대** 넣지 마세요.

```json
"global_fields": ["SECURITY_PATCH"]
```

## 모듈 업데이터

모듈 자체의 업데이터는 자신의 설정을 `/data/adb/COPG-VD/vdlu/config`에 한 줄에 하나씩
`key=value`로 보관합니다. **업데이트** 탭이 당신을 위해 그것을 작성합니다.

| 키 | 기본값 | 의미 |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | 서명된 업데이트 피드를 읽어 오는 곳. |
| `channel` | `stable` | 어느 릴리스 라인을 따를지. |
| `auto_on_reboot` | `1` | 부팅할 때마다 새 버전을 확인합니다. 이미 진행 중인 업데이트는 어느 쪽이든 마무리됩니다. |
| `auto_on_webui_open` | `1` | WebUI가 열릴 때 새 버전을 확인합니다. |
| `net_policy` | `any` | 자동 확인이 사용할 수 있는 네트워크. |
| `boot_retry_minutes` | `1440` | 아직 네트워크가 없는 동안 부팅이 계속 시도하는 시간. |
| `profile`, `pubkey_dir`, `key_id` | `hardened`, `keyring`, `vd-2026` | 피드를 검증하는 방식. 그대로 두세요: 올바른 키가 없으면 모든 업데이트가 거부됩니다. |

`source`, `channel`, `key_id` 또는 `boot_retry_minutes`가 없으면 부팅 시 다시 채워집니다. 두 `auto_*`
스위치는 당신의 선택이며 절대 복원되지 않습니다.

## 예시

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

> _이 문서는 Claude (Anthropic)로 생성되었으며 VD171이 유지 관리합니다. 수정 및 개선을 환영합니다. [CONTRIBUTING.md](CONTRIBUTING.md)를 참조하세요._
