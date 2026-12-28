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

> **Languages:** [English](../../SECURITY.md) · [العربية](../ar/SECURITY.md) · [Čeština](../cs/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [Español](../es/SECURITY.md) · [فارسی](../fa/SECURITY.md) · Français · [हिन्दी](../hi/SECURITY.md) · [Bahasa Indonesia](../id/SECURITY.md) · [Italiano](../it/SECURITY.md) · [日本語](../ja/SECURITY.md) · [한국어](../ko/SECURITY.md) · [Nederlands](../nl/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Português](../pt/SECURITY.md) · [Русский](../ru/SECURITY.md) · [Svenska](../sv/SECURITY.md) · [ไทย](../th/SECURITY.md) · [Türkçe](../tr/SECURITY.md) · [Українська](../uk/SECURITY.md) · [Tiếng Việt](../vi/SECURITY.md) · [中文](../zh/SECURITY.md)

---

# Politique de sécurité

COPG-VD s'exécute en tant que root et est injecté dans les processus des applications via
Zygisk. Nous prenons la sécurité au sérieux.

## Signaler une vulnérabilité

- **Site :** https://vd171.ru
- **Site :** https://vd.priv8.ru
- **Site :** https://vd171.github.io/VD-Modules/
- **Source :** https://github.com/VD171/COPG-VD
- **Issues :** https://github.com/VD171/COPG-VD/issues
- **GitHub :** [@VD171](https://github.com/VD171)
- **XDA-Developers :** [@VD171](https://xdaforums.com/m/vd171.4699873/)
- **Fil XDA :** https://xdaforums.com/t/COPG-VD.4807698/
- **Telegram :** [@VD_Priv8](https://t.me/VD_Priv8)
- **Channel :** [@Priv8_VD](https://t.me/Priv8_VD)
- **Discord :** [@VD.Priv8](https://discord.com/users/1296831918989639721)
- **E-mail :** vd.priv8@pm.me

Incluez une description claire et, si possible, les étapes pour reproduire. Nous répondrons
dès que possible et vous créditerons si vous le souhaitez.

## Notes sur le scope

- La configuration vit à `/data/adb/COPG-VD/COPG-VD.json`, lisible uniquement par root. Le module la
  lit depuis le processus injecté via une règle SELinux dédiée qu'il livre lui-même, il ne
  contient aucun identifiant ni phrase de passe.
- Les hooks de spoofing sont attachés à des applications actives et sont null-checked afin
  qu'un profil malformé se dégrade en douceur au lieu de planter l'application.
- Il n'y a **aucune télémétrie**. Le réseau n'est utilisé que par les fonctions de mise à
  jour, dont chacune peut être désactivée : le rafraîchissement du profil au démarrage (un
  fichier de ce dépôt), la récupération optionnelle d'un profil Pixel depuis
  [github.com/VictorGabriel7Dev/build.prop](https://github.com/VictorGabriel7Dev/build.prop)
  et le programme de mise à jour du module lui-même (le flux à `vd171.github.io/VD-Modules`).
  Tout ce qui est récupéré arrive via HTTPS et sa signature est vérifiée avant usage.
- Chaque binaire et bibliothèque pré-compilé est traçable jusqu'à un upstream public épinglé
  et est compilé en CI depuis des sources que vous pouvez inspecter.

<!-- doc-footer -->

---

> _Cette documentation a été générée avec Claude (Anthropic) et est maintenue par VD171. Les corrections et améliorations sont les bienvenues, voir [CONTRIBUTING.md](CONTRIBUTING.md)._
