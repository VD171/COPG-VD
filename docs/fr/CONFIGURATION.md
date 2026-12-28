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

> **Languages:** [English](../CONFIGURATION.md) · [العربية](../ar/CONFIGURATION.md) · [Čeština](../cs/CONFIGURATION.md) · [Deutsch](../de/CONFIGURATION.md) · [Español](../es/CONFIGURATION.md) · [فارسی](../fa/CONFIGURATION.md) · Français · [हिन्दी](../hi/CONFIGURATION.md) · [Bahasa Indonesia](../id/CONFIGURATION.md) · [Italiano](../it/CONFIGURATION.md) · [日本語](../ja/CONFIGURATION.md) · [한국어](../ko/CONFIGURATION.md) · [Nederlands](../nl/CONFIGURATION.md) · [Polski](../pl/CONFIGURATION.md) · [Português](../pt/CONFIGURATION.md) · [Русский](../ru/CONFIGURATION.md) · [Svenska](../sv/CONFIGURATION.md) · [ไทย](../th/CONFIGURATION.md) · [Türkçe](../tr/CONFIGURATION.md) · [Українська](../uk/CONFIGURATION.md) · [Tiếng Việt](../vi/CONFIGURATION.md) · [中文](../zh/CONFIGURATION.md)

---

# Référence de configuration

Tout le module est piloté par un seul fichier : `/data/adb/COPG-VD/COPG-VD.json`. La WebUI l'écrit
pour vous, mais vous pouvez l'éditer à la main. Un exemple livré se trouve à
`module/COPG-VD.json.example`.
Il s'agit de la source unique de vérité. La copie sous le répertoire du module n'est qu'une trace de ce que le dernier démarrage a appliqué. Une config laissée par une version plus ancienne à `/data/adb/COPG-VD.json` est déplacée automatiquement dans ce répertoire. Le journal et l'état propres au module (`update.log`, `update.state`, `version.state`) et le dossier du programme de mise à jour du module (`vdlu/`) résident ici aussi.

Règles :

- **Les chaînes utilisent uniquement des guillemets doubles**, comme en JSON.
- **Chaque champ est optionnel.** Un champ qui n'est pas fourni est ignoré et la valeur
  propre de la ROM est conservée.
- Lancez **Analyser** après une édition à la main : un fichier qui ne se parse pas fait que
  le module ne spoofe **rien**, et seul logcat le dit.

## Clés de premier niveau

| Clé | Type | Signification |
|---|---|---|
| `scope_mode` | string | `playstore` (par défaut), `global`, `whitelist` ou `blacklist`. Voir [USER-GUIDE.md](USER-GUIDE.md). |
| `scope_whitelist` | array | Paquets qui reçoivent le spoof quand `scope_mode` est `whitelist`. |
| `scope_blacklist` | array | Paquets exclus quand `scope_mode` est `blacklist`. |
| `scope_playstore_targets` | array | Processus qui reçoivent le spoof quand `scope_mode` est `playstore`. Vide ou absent signifie les services Google Play, leur processus unstable et le Play Store. |
| `COPG-VD` | object | Le profil : les champs Build à présenter (voir ci-dessous). |
| `COPG-VD-Delete` | array | Noms de champs à retirer au lieu de définir (le champ Build devient null, une propriété est retirée avec `resetprop --delete`). |
| `COPG-VD-Settings` | object | Réglages du module qui voyagent avec le profil (voir ci-dessous). |
| `motor_jni` | bool | Moteur des champs Build (réécrit `android.os.Build.*`). Par défaut `true`. |
| `motor_prop_hook` | bool | Moteur de propriétés par processus (remap clean-room des propriétés). Il ne s'exécute que quand `prop_method` est `mmap`. |
| `prop_method` | string | `off` (par défaut) ou `mmap`. Avec `off`, le moteur de propriétés ne fait rien. |
| `resetprop` | object | Les groupes de propriétés à l'échelle de l'appareil : `{ "enabled": true, "grupos": { "identity": true } }`. Les groupes sont `identity`, `version`, `boot_state`, `selinux_bootmode`, `adb_usb`, `anti_emulator` et `cleanup`. Un groupe omis est activé. |
| `motor_drm` | bool | Moteur DRM / Widevine. Par défaut `false`. |
| `drm_targets` | array | Applications qui reçoivent le spoof DRM indépendamment de `scope_mode`. Vide = suivre le scope. |
| `global_fields` | array | Champs Build appliqués à l'échelle de l'appareil même en mode scoped, pour les champs sûrs côté cohérence uniquement. |
| `process_overrides` | object | Surcharges de champs par processus : `{ "process.name": { "FIELD": "value" } }`. Une entrée couvre aussi les sous-processus de cette application. |
| `verbose_logs` | bool | Détail logcat supplémentaire pour le débogage. Par défaut `false`. |

## L'objet profil `COPG-VD`

Chaque entrée est un champ d'appareil présenté aux processus ciblés. Les plus courants :

| Groupe | Champs |
|---|---|
| Identité | `BRAND`, `DEVICE`, `MANUFACTURER`, `MODEL`, `PRODUCT`, `FINGERPRINT`, `BOARD`, `HARDWARE` |
| Build id | `DISPLAY`, `ID`, `INCREMENTAL`, `TIMESTAMP`, `HOST`, `USER`, `BOOTLOADER`, `ODM_SKU`, `SKU` |
| Attestation | `SECURITY_PATCH`, `FIRST_API_LEVEL`, `UUID`, `SDK_FINGERPRINT` |
| Version (spécial) | `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL`, `CODENAME`, `PREVIEW_SDK` |

Les champs Build `*_FOR_ATTESTATION` (`BRAND_FOR_ATTESTATION`, `DEVICE_FOR_ATTESTATION`,
`MANUFACTURER_FOR_ATTESTATION`, `MODEL_FOR_ATTESTATION`, `PRODUCT_FOR_ATTESTATION`) ne sont pas
des clés à part entière : ils reflètent toujours le champ ordinaire, si bien que les deux ne
divergent jamais. `TYPE` et `TAGS` sont toujours présentés comme `user` et `release-keys`.

> **Le groupe version est spécial.** `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` et `CODENAME`
> décrivent votre ROM, pas l'appareil usurpé. Ils ne sont pas dans le profil livré et ne
> s'appliquent que lorsque `COPG-VD-Settings.spoof_version` l'autorise. Le numéro de SDK ne dépasse
> jamais celui de la ROM, car cela fait faire un softloop au téléphone. Voir
> [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap).

### États de champ

| État | Comment | Résultat |
|---|---|---|
| Définir | `"KEY": "value"` | Écrit la valeur. |
| Vide | `"KEY": ""` | Écrit une valeur vide. |
| Supprimer | nom dans `"COPG-VD-Delete": [ ... ]` | Retire le champ. |
| Ignorer | laisser la clé de côté | Conserve la valeur propre de la ROM. |

### DRM

`DRM_SECURITY_LEVEL` (`L1` ou `L3`) est le niveau Widevine rapporté quand `motor_drm` est activé.

## `COPG-VD-Settings`

Réglages qui voyagent avec le profil, pour qu'une sauvegarde emporte vos choix.

| Clé | Type / valeurs | Signification |
|---|---|---|
| `resetprop` | bool | Si le moteur resetprop à l'échelle de l'appareil s'exécute. |
| `autoupdate` | bool | Si `fingerprint-update.sh` s'exécute une fois par démarrage. Activé par défaut. |
| `lang` | code de langue | La dernière langue choisie dans la WebUI. |
| `spoof_version` | `never` / `rom` / `force` | Comment le groupe version d'Android s'applique. `never` est le défaut. `rom` applique une version identique ou plus ancienne, les quatre champs ensemble ou aucun. `force` applique la version et le codename tels qu'ils sont écrits, et exige aussi la confirmation donnée dans la WebUI de ce téléphone. Le SDK ne dépasse jamais celui de la ROM. |

## `global_fields`

Les champs Build dans cette liste sont appliqués à l'échelle de l'appareil même en mode
scoped, pour garder une valeur cohérente partout. Ne l'utilisez que pour les champs sûrs
côté cohérence: le security patch est le cas habituel. **Ne jamais** mettre l'identity ou
le groupe version d'Android ici.

```json
"global_fields": ["SECURITY_PATCH"]
```

## Le programme de mise à jour du module

Le programme de mise à jour du module lui-même garde ses propres réglages dans
`/data/adb/COPG-VD/vdlu/config`, un `key=value` par ligne. L'onglet **Mises à jour** l'écrit pour vous.

| Clé | Par défaut | Signification |
|---|---|---|
| `source` | `https://vd171.github.io/VD-Modules/COPG-VD` | D'où le flux de mise à jour signé est lu. |
| `channel` | `stable` | Quelle ligne de versions suivre. |
| `auto_on_reboot` | `1` | Chercher une nouvelle version à chaque démarrage. Une mise à jour déjà en cours est terminée dans tous les cas. |
| `auto_on_webui_open` | `1` | Chercher une nouvelle version à l'ouverture de la WebUI. |
| `net_policy` | `any` | Quels réseaux une vérification automatique peut utiliser. |
| `boot_retry_minutes` | `1440` | Combien de temps un démarrage continue d'essayer tant qu'il n'y a pas encore de réseau. |
| `profile`, `pubkey_dir`, `key_id` | `hardened`, `keyring`, `vd-2026` | Comment le flux est vérifié. Laissez-les tels quels : sans la bonne clé, toute mise à jour est refusée. |

Un `source`, `channel`, `key_id` ou `boot_retry_minutes` manquant est remis en place au démarrage. Les deux
interrupteurs `auto_*` relèvent de votre choix et ne sont jamais restaurés.

## Exemple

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

> _Cette documentation a été générée avec Claude (Anthropic) et est maintenue par VD171. Les corrections et améliorations sont les bienvenues, voir [CONTRIBUTING.md](CONTRIBUTING.md)._
