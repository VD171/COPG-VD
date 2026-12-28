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

> **Languages:** [English](../FILE-STRUCTURE.md) · [العربية](../ar/FILE-STRUCTURE.md) · [Čeština](../cs/FILE-STRUCTURE.md) · [Deutsch](../de/FILE-STRUCTURE.md) · [Español](../es/FILE-STRUCTURE.md) · [فارسی](../fa/FILE-STRUCTURE.md) · [Français](../fr/FILE-STRUCTURE.md) · [हिन्दी](../hi/FILE-STRUCTURE.md) · [Bahasa Indonesia](../id/FILE-STRUCTURE.md) · [Italiano](../it/FILE-STRUCTURE.md) · [日本語](../ja/FILE-STRUCTURE.md) · [한국어](../ko/FILE-STRUCTURE.md) · [Nederlands](../nl/FILE-STRUCTURE.md) · [Polski](../pl/FILE-STRUCTURE.md) · Português · [Русский](../ru/FILE-STRUCTURE.md) · [Svenska](../sv/FILE-STRUCTURE.md) · [ไทย](../th/FILE-STRUCTURE.md) · [Türkçe](../tr/FILE-STRUCTURE.md) · [Українська](../uk/FILE-STRUCTURE.md) · [Tiếng Việt](../vi/FILE-STRUCTURE.md) · [中文](../zh/FILE-STRUCTURE.md)

---

# Estrutura de arquivos

Onde tudo fica no repositório.

```
COPG-VD/
├── zygisk/                     # fonte nativa (embutida no libspoof.so, por ABI)
│   ├── spoof_module.cpp        # o módulo Zygisk: escopo, engines, config
│   ├── version_rule.hpp        # a regra da versão do Android, a mesma de module/version.sh
│   ├── prop_virtualizer.cpp    # remapeamento de propriedades por processo clean-room (prop hook)
│   ├── prop_virtualizer.hpp
│   ├── atexit.cpp              # vendorizado (AOSP)
│   ├── jsmn.h                  # parser JSON vendorizado (MIT)
│   ├── zygisk.hpp              # o header da API do Zygisk
│   └── CMakeLists.txt
│
├── module/                     # o módulo flasheável
│   ├── module.prop             # id, nome, versão, versionCode, updateJson
│   ├── customize.sh            # configuração na instalação
│   ├── service.sh              # boot: aplica os grupos resetprop de todo o dispositivo
│   ├── post-fs-data.sh         # pre-zygote: decisão de versão do Android, gatilho de boot do VDLU + troca de .so em staging
│   ├── uninstall.sh            # remove o módulo e seu estado transiente
│   ├── fingerprint-update.sh   # buscador de perfil + Analyze
│   ├── version.sh              # política da versão do Android: a regra e a decisão de cada boot
│   ├── sepolicy.rule           # permite que o processo injetado leia a config
│   ├── update.json             # manifesto do atualizador in-app
│   ├── COPG-VD.json.example     # uma config de exemplo documentada
│   ├── COPG-VD.json.example.sig # assinatura da config de exemplo
│   ├── .vd/sha256-gate.sh      # verificação de integridade do zip na instalação
│   ├── zygisk/<abi>.so         # biblioteca compilada (adicionada pela CI no empacotamento)
│   ├── etc/copgvd_scope.dex    # helper compilado da lista de apps (adicionado pela CI no empacotamento)
│   ├── META-INF/               # stub instalador
│   ├── system/                 # arquivos montados no sistema
│   ├── vdlu/                   # auto-atualizador do VDLU (incremental sem flash)
│   │   ├── update.sh  vdlu-verify     # engine + verificação de assinatura ed25519-mini
│   │   ├── config.default  baseline.json   # perfil + seed de instalação assinada
│   │   ├── keyring/                    # chaves públicas dos releases e do feed de perfis (32 bytes crus)
│   │   └── verify/<abi>/ed25519-mini   # verificador embutido (ABI do dispositivo mantida na instalação)
│   └── webroot/                # a WebUI
│       ├── index.html  scripts.js  i18n.js  styles.css  fonts.css  config.json
│       ├── ns.js  boot.js  shell.js  theme.css  cs-dropdown.js  cs-dropdown.css  vdlu.js  vdlu.css
│       ├── marked.min.js  icon.png  THIRD-PARTY.md
│       ├── fonts/              # fontes auto-hospedadas
│       ├── lang/               # en.js + en.json + 21 traduções <code>.json
│       └── vdlu-i18n/
│
├── dex/                        # auxiliar da lista de apps e processos (compilado em module/etc)
│
├── .github/
│   ├── workflows/
│   │   ├── COPG-VD.yml          # build + release (workflow_dispatch)
│   │   ├── ci.yml               # verificações a cada push e pull request
│   │   ├── update-json.yml      # prévia manual do perfil mais recente
│   │   ├── refresh-release-notes.yml  # reescreve as notas de um release publicado
│   │   └── wiki-sync.yml        # espelha docs/ para o wiki do GitHub
│   └── scripts/
│       ├── version.sh           # fonte única da versão (module.prop)
│       ├── gen_wiki.sh          # renderiza o wiki a partir de docs/
│       └── update_copg_json.py  # auxiliar que atualiza o perfil embarcado
│
├── tests/                      # o teste da regra de versão e as sondas do hook de propriedades
│
├── tools/                      # scripts de manutenção de documentação e i18n
│   ├── fix-switchers.py        # define o seletor de idioma em cada doc
│   ├── fix-links.py            # normaliza os links entre docs por localização
│   ├── readme-docs.py          # atualiza a seção de documentação do README
│   ├── sync-docs-example.py    # mantém o exemplo das docs no perfil distribuído
│   ├── doc-footer.py           # define o rodapé em todo doc
│   └── screenshots/            # tira as capturas de tela da WebUI
│
├── docs/                       # documentação (esta pasta)
│   ├── USER-GUIDE.md  CONFIGURATION.md  ARCHITECTURE.md  FILE-STRUCTURE.md  AI-AGENTS.md
│   ├── <code>/                 # as mesmas docs em cada um dos 21 idiomas
│   ├── screenshots/<code>/     # a WebUI em cada idioma
│   └── _tree-comments/         # traduções dos comentários desta árvore
│
├── README.md + README.<code>.md   # 22 idiomas
├── CHANGELOG.md
├── CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md
├── LICENSE                     # AGPL-3.0-or-later
├── NOTICE.md  LICENSE-APACHE
└── images/                     # imagens usadas pelo README
```

## A configuração de runtime (não está no repositório)

`/data/adb/COPG-VD/` no dispositivo é o diretório próprio do módulo: `COPG-VD.json` guarda o perfil e as
configurações (veja [CONFIGURATION.md](CONFIGURATION.md)), junto com `update.log`, `update.state` e
`update.status`, a decisão de versão do Android de cada boot (`version.state`, e `version.trial`,
`version.tripped` e `.force` quando se aplicam), a configuração anterior (`COPG-VD.json.bak`) e a
pasta do atualizador do módulo (`vdlu/`). A configuração nunca é commitada,
`module/COPG-VD.json.example` é o template.

<!-- doc-footer -->

---

> _Esta documentação foi gerada com o Claude (Anthropic) e é mantida por VD171. Correções e melhorias são bem-vindas, veja [CONTRIBUTING.md](CONTRIBUTING.md)._
