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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · 한국어 · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · [Português](../pt/FILE-STRUCTURE.md) · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# 파일 구조

리포지토리 내 모든 것의 위치.

```
COPG-VD/
├── zygisk/                     # 네이티브 소스 (libspoof.so에 빌드됨, ABI별)
│   ├── spoof_module.cpp        # Zygisk 모듈: 범위, 엔진, 설정
│   ├── version_rule.hpp        # Android 버전 규칙, module/version.sh와 동일
│   ├── prop_virtualizer.cpp    # 클린룸 방식의 프로세스별 속성 재매핑 (prop hook)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # 벤더링됨 (AOSP)
│   ├── jsmn.h                  # 벤더링된 JSON 파서 (MIT)
│   ├── zygisk.hpp              # Zygisk API 헤더
│   └── CMakeLists.txt
│
├── module/                     # 플래시 가능한 모듈
│   ├── module.prop             # id, 이름, 버전, versionCode, updateJson
│   ├── customize.sh            # 설치 시점 설정
│   ├── service.sh              # 부팅: 기기 전역 resetprop 그룹을 적용
│   ├── post-fs-data.sh         # pre-zygote: Android 버전 결정, VDLU 부팅 트리거 + 스테이징된 .so 교체
│   ├── uninstall.sh            # 모듈과 그 임시 상태를 제거
│   ├── fingerprint-update.sh   # 프로필 페처 + Analyze
│   ├── version.sh              # Android 버전 정책: 규칙과 부팅마다의 결정
│   ├── sepolicy.rule           # 주입된 프로세스가 설정을 읽을 수 있게 함
│   ├── update.json             # 인앱 업데이터 매니페스트
│   ├── COPG-VD.json.example     # 문서화된 예시 설정
│   ├── COPG-VD.json.example.sig # 예시 설정의 서명
│   ├── .vd/sha256-gate.sh      # 설치 시점의 zip 무결성 검사
│   ├── zygisk/<abi>.so         # 빌드된 라이브러리 (패키지 시점에 CI가 추가)
│   ├── etc/copgvd_scope.dex    # 빌드된 앱 목록 헬퍼 (패키지 시점에 CI가 추가)
│   ├── META-INF/               # 설치 프로그램 stub
│   ├── system/                 # 시스템에 마운트되는 파일
│   ├── vdlu/                   # VDLU 자체 업데이터 (플래시 없는 증분)
│   │   ├── update.sh  vdlu-verify     # 엔진 + ed25519-mini 서명 검사
│   │   ├── config.default  baseline.json   # 프로필 + 서명된 설치 시드
│   │   ├── keyring/                    # 릴리스와 프로필 피드의 공개키 (원시 32바이트)
│   │   └── verify/<abi>/ed25519-mini   # 내장 검증기 (설치 시 기기 ABI 유지)
│   └── webroot/                # WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # 자체 호스팅 글꼴
│       ├── lang/               # en.js + en.json + 21개 <code>.json 번역
│       └── vdlu-i18n/
│
├── dex/                        # 앱 및 프로세스 목록 도우미 (module/etc에 빌드됨)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # 빌드 + 릴리스 (workflow_dispatch)
│   │   ├── ci.yml               # 모든 push와 pull request에서 실행되는 검사
│   │   ├── update-json.yml      # 최신 프로필의 수동 미리보기
│   │   ├── refresh-release-notes.yml  # 게시된 릴리스의 노트를 다시 작성
│   │   └── wiki-sync.yml        # docs/ 를 GitHub wiki로 미러링
│   └── scripts/
│       ├── version.sh           # 버전의 단일 출처 (module.prop)
│       ├── gen_wiki.sh          # docs/ 에서 wiki 생성
│       └── update_copg_json.py  # 동봉된 프로필 업데이트 도우미
│
├── tests/                      # 버전 규칙 테스트와 속성 후크 프로브
│
├── tools/                      # 문서 및 i18n 유지보수 스크립트
│   ├── fix-switchers.py        # 모든 문서에 언어 전환기를 설정
│   ├── fix-links.py            # 위치별로 문서 간 링크를 정규화
│   ├── readme-docs.py          # README 문서 섹션을 갱신
│   ├── sync-docs-example.py    # 문서 예시를 배포된 프로필에 맞게 유지
│   ├── doc-footer.py           # 모든 문서에 푸터를 설정
│   └── screenshots/            # WebUI 스크린샷을 촬영
│
├── docs/                       # 문서 (이 폴더)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # 21개 언어 각각의 동일한 문서
│   ├── screenshots/<code>/     # 각 언어의 WebUI
│   └── _tree-comments/         # 이 트리의 주석 번역
│
├── README.md + README.<code>.md   # 22개 언어
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # README가 사용하는 이미지
```

## 런타임 config (리포지토리에 없음)

디바이스의 `/data/adb/COPG-VD/`는 모듈 자신의 디렉터리입니다: `COPG-VD.json`이 프로파일과 설정을
담고 있으며([CONFIGURATION.md](CONFIGURATION.md) 참조), `update.log`, `update.state`, `update.status`,
부팅마다의 Android 버전 결정(`version.state`, 해당되는 경우 `version.trial`, `version.tripped`, `.force`),
이전 config(`COPG-VD.json.bak`), 모듈 업데이터의 폴더(`vdlu/`)가
함께 있습니다. config는 절대 커밋되지 않습니다, `module/COPG-VD.json.example`이
템플릿입니다.

<!-- doc-footer -->

---

> _이 문서는 Claude (Anthropic)로 생성되었으며 VD171이 유지 관리합니다. 수정 및 개선을 환영합니다. [CONTRIBUTING.md](CONTRIBUTING.md)를 참조하세요._
