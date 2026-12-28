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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · [Čeština](../cs/CONFIGURATION.md) · [Deutsch](../de/CONFIGURATION.md) · [Español](../es/CONFIGURATION.md) · [فارسی](../fa/CONFIGURATION.md) · [Français](../fr/CONFIGURATION.md) · [हिन्दी](../hi/CONFIGURATION.md) · [Bahasa Indonesia](../id/CONFIGURATION.md) · [Italiano](../it/CONFIGURATION.md) · [日本語](../ja/CONFIGURATION.md) · [한국어](../ko/CONFIGURATION.md) · [Nederlands](../nl/CONFIGURATION.md) · [Polski](../pl/CONFIGURATION.md) · Português · [Русский](../ru/CONFIGURATION.md) · [Svenska](../sv/CONFIGURATION.md) · [ไทย](../th/CONFIGURATION.md) · [Türkçe](../tr/CONFIGURATION.md) · [Українська](../uk/CONFIGURATION.md) · [Tiếng Việt](../vi/CONFIGURATION.md) · [中文](../zh/CONFIGURATION.md)

---

# Referência de configuração

O módulo inteiro é controlado por um único arquivo: `/data/adb/COPG-VD/COPG-VD.json`. A WebUI o escreve por
você, mas você pode editá-lo à mão. Um exemplo que vem com o módulo fica em `module/COPG-VD.json.example`.
Esta é a única fonte da verdade. A cópia dentro do diretório do módulo é apenas um registro do que o último boot aplicou.
Uma configuração que sobrou de uma versão mais antiga em `/data/adb/COPG-VD.json` é movida automaticamente
para este diretório. O próprio log e o estado do módulo (`update.log`, `update.state`,
`version.state`) e a pasta do atualizador do módulo (`vdlu/`) também ficam aqui.

Regras:

- **Strings usam apenas aspas duplas**, como no JSON.
- **Todo campo é opcional.** Um campo que não é fornecido é ignorado e o próprio
  valor da ROM é mantido.
- Rode o **Analisar** depois de editar à mão: um arquivo que não faz parse faz o módulo não fazer spoof de
  **nada**, e só o logcat avisa.

## Chaves de nível superior

| Chave | Tipo | Significado |
|---|---|---|
| `scope_mode` | string | `playstore` (padrão), `global`, `whitelist` ou `blacklist`. Veja [USER-GUIDE.md](USER-GUIDE.md). |
| `scope_whitelist` | array | Pacotes que recebem o spoof quando `scope_mode` é `whitelist`. |
| `scope_blacklist` | array | Pacotes excluídos quando `scope_mode` é `blacklist`. |
| `scope_playstore_targets` | array | Processos que recebem o spoof quando `scope_mode` é `playstore`. Vazio ou ausente significa o Google Play services, o processo unstable dele e a Play Store. |
| `COPG-VD` | object | O perfil: os campos de Build a apresentar (veja abaixo). |
| `COPG-VD-Delete` | array | Nomes de campos a remover em vez de definir (o campo de Build vira null, uma propriedade é removida com `resetprop --delete`). |
| `COPG-VD-Settings` | object | Configurações do módulo que viajam com o perfil (veja abaixo). |
| `motor_jni` | bool | Motor de campos de Build (reescreve `android.os.Build.*`). Padrão `true`. |
| `motor_prop_hook` | bool | Motor de propriedades por processo (remapeamento clean-room de propriedades). Só roda quando `prop_method` é `mmap`. |
| `prop_method` | string | `off` (padrão) ou `mmap`. Com `off` o motor de propriedades não faz nada. |
| `resetprop` | object | Os grupos de propriedades de todo o dispositivo: `{ "enabled": true, "grupos": { "identity": true } }`. Os grupos são `identity`, `version`, `boot_state`, `selinux_bootmode`, `adb_usb`, `anti_emulator` e `cleanup`. Um grupo deixado de fora fica ligado. |
| `motor_drm` | bool | Motor DRM / Widevine. Padrão `false`. |
| `drm_targets` | array | Apps que recebem o spoof de DRM independentemente do `scope_mode`. Vazio = segue o escopo. |
| `global_fields` | array | Campos de Build aplicados em todo o dispositivo mesmo em um modo com escopo, apenas para campos seguros quanto à coerência. |
| `process_overrides` | object | Sobrescritas de campos por processo: `{ "process.name": { "FIELD": "value" } }`. Uma entrada também cobre os subprocessos desse app. |
| `verbose_logs` | bool | Detalhe extra de logcat para depuração. Padrão `false`. |

## O objeto de perfil `COPG-VD`

Cada entrada é um campo de dispositivo apresentado aos processos alvo. Os mais comuns:

| Grupo | Campos |
|---|---|
| Identidade | `BRAND`, `DEVICE`, `MANUFACTURER`, `MODEL`, `PRODUCT`, `FINGERPRINT`, `BOARD`, `HARDWARE` |
| Build id | `DISPLAY`, `ID`, `INCREMENTAL`, `TIMESTAMP`, `HOST`, `USER`, `BOOTLOADER`, `ODM_SKU`, `SKU` |
| Atestação | `SECURITY_PATCH`, `FIRST_API_LEVEL`, `UUID`, `SDK_FINGERPRINT` |
| Versão (especial) | `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`, `PREVIEW_SDK` |

Os campos de Build `*_FOR_ATTESTATION` (`BRAND_FOR_ATTESTATION`, `DEVICE_FOR_ATTESTATION`,
`MANUFACTURER_FOR_ATTESTATION`, `MODEL_FOR_ATTESTATION`, `PRODUCT_FOR_ATTESTATION`) não são chaves
próprias: eles sempre espelham o campo comum, então os dois nunca divergem. `TYPE` e `TAGS` são
sempre apresentados como `user` e `release-keys`.

> **O grupo de versão é especial.** `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` e `CODENAME`
> descrevem a sua ROM, não o dispositivo do spoof. Eles não estão no perfil que vem com o módulo e só se
> aplicam quando `COPG-VD-Settings.spoof_version` permite. O número do SDK nunca passa do da ROM,
> porque isso causa softloop no telefone. Veja
> [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap).

### Estados dos campos

| Estado | Como | Resultado |
|---|---|---|
| Definir | `"KEY": "value"` | Escreve o valor. |
| Vazio | `"KEY": ""` | Escreve um valor vazio. |
| Remover | nome em `"COPG-VD-Delete": [ ... ]` | Remove o campo. |
| Pular | deixe a chave de fora | Mantém o próprio valor da ROM. |

### DRM

`DRM_SECURITY_LEVEL` (`L1` ou `L3`) é o nível Widevine reportado quando `motor_drm` está ligado.

## `COPG-VD-Settings`

Configurações que viajam com o perfil, para que um backup carregue as suas escolhas.

| Chave | Tipo / valores | Significado |
|---|---|---|
| `resetprop` | bool | Se o motor resetprop de todo o dispositivo roda. |
| `autoupdate` | bool | Se o `fingerprint-update.sh` roda uma vez por boot. Padrão ligado. |
| `lang` | código de idioma | O último idioma escolhido na WebUI. |
| `spoof_version` | `never` / `rom` / `force` | Como o grupo de versão do Android se aplica. `never` é o padrão. `rom` aplica uma versão igual ou mais antiga, os quatro campos juntos ou nenhum. `force` aplica a versão e o codename como estão escritos, e também precisa da confirmação dada na WebUI daquele telefone. O SDK nunca passa do da ROM. |

## `global_fields`

Os campos de Build nesta lista são aplicados em todo o dispositivo mesmo em um modo com escopo, para manter um valor
consistente em todo lugar. Use-a apenas para campos seguros quanto à coerência: o security patch é o
usual. **Nunca** coloque identidade ou o grupo de versão do Android aqui.

```json
"global_fields": ["SECURITY_PATCH"]
```

## O atualizador do módulo

O atualizador do próprio módulo guarda as configurações dele em `/data/adb/COPG-VD/vdlu/config`, um
`key=value` por linha. A aba **Atualizações** escreve esse arquivo por você.

| Chave | Padrão | Significado |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | De onde o feed de atualização assinado é lido. |
| `channel` | `stable` | Qual linha de releases seguir. |
| `auto_on_reboot` | `1` | Procura uma nova versão a cada boot. Uma atualização já em andamento é concluída de qualquer forma. |
| `auto_on_webui_open` | `1` | Procura uma nova versão quando a WebUI abre. |
| `net_policy` | `any` | Quais redes uma verificação automática pode usar. |
| `boot_retry_minutes` | `1440` | Por quanto tempo um boot segue tentando enquanto ainda não há rede. |
| `profile`, `pubkey_dir`, `key_id` | `hardened`, `keyring`, `vd-2026` | Como o feed é verificado. Deixe como estão: sem a chave certa, toda atualização é recusada. |

Um `source`, `channel`, `key_id` ou `boot_retry_minutes` ausente é reposto no boot. As duas chaves `auto_*`
são escolha sua e nunca são restauradas.

## Exemplo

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

> _Esta documentação foi gerada com o Claude (Anthropic) e é mantida por VD171. Correções e melhorias são bem-vindas, veja [CONTRIBUTING.md](CONTRIBUTING.md)._
