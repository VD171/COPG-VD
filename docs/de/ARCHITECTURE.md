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

> **Languages:** [English](../ARCHITECTURE.md) · [العربية](../ar/ARCHITECTURE.md) · [Čeština](../cs/ARCHITECTURE.md) · Deutsch · [Español](../es/ARCHITECTURE.md) · [فارسی](../fa/ARCHITECTURE.md) · [Français](../fr/ARCHITECTURE.md) · [हिन्दी](../hi/ARCHITECTURE.md) · [Bahasa Indonesia](../id/ARCHITECTURE.md) · [Italiano](../it/ARCHITECTURE.md) · [日本語](../ja/ARCHITECTURE.md) · [한국어](../ko/ARCHITECTURE.md) · [Nederlands](../nl/ARCHITECTURE.md) · [Polski](../pl/ARCHITECTURE.md) · [Português](../pt/ARCHITECTURE.md) · [Русский](../ru/ARCHITECTURE.md) · [Svenska](../sv/ARCHITECTURE.md) · [ไทย](../th/ARCHITECTURE.md) · [Türkçe](../tr/ARCHITECTURE.md) · [Українська](../uk/ARCHITECTURE.md) · [Tiếng Việt](../vi/ARCHITECTURE.md) · [中文](../zh/ARCHITECTURE.md)

---

# Architektur

COPG-VD ist ein Zygisk-Modul: eine kleine native Bibliothek (`libspoof.so`), die der Zygisk-Loader
in Zygote und von dort in App-Prozesse injiziert. Alles, was es tut, ist, den Prozessen, die Sie
anvisieren, eine gewählte Geräteidentität zu präsentieren. Es gibt keine App und, abgesehen vom
optionalen Profil- und Update-Abruf, kein Netzwerk.

## Lebenszyklus

1. **Zygote-Start.** Wenn Zygote bootet, ruft der Loader das `onLoad` des Moduls auf. Es
   liest `/data/adb/COPG-VD/COPG-VD.json` einmal: die Geltungsbereichskonfiguration und das Profil.
2. **App-Fork.** Für jede App, die Zygote forkt, entscheidet das Modul in
   `preAppSpecialize`, ob dieser Prozess im Geltungsbereich ist:
   - **im Haupt-Geltungsbereich** (`playstore` / `global` / `whitelist` / `blacklist`), oder
   - **im DRM-Geltungsbereich** (in `drm_targets` aufgeführt).
   Ist er in keinem von beiden, **löst sich** das Modul von diesem Prozess (`dlclose`) und hinterlässt keine
   Spur darin.
3. **Specialize.** Für einen Prozess, der bleibt, werden die Engines in `postAppSpecialize` angewendet,
   solange der Prozess noch privilegiert ist.

Weil Forks die Speicherkopie von Zygote per Copy-on-Write erben, startet jede App von der beim Boot
gelesenen Konfiguration. Das Modul liest die Datei pro anvisiertem Prozess nur dann erneut, wenn sie sich
tatsächlich geändert hat, sodass eine neu gestartete oder wieder geöffnete App ein bearbeitetes Profil aufgreift: aber
die Geltungsbereichsentscheidung selbst wird beim Start von Zygote getroffen, sodass **das Ändern des Geltungsbereichs, der Engines oder von
`drm_targets` einen Neustart erfordert**.

## Die Engines

Jede ist unabhängig und schaltbar.

- **Build-Felder (`motor_jni`).** Schreibt `android.os.Build.*` (und `Build.VERSION.*`)
  im anvisierten Prozess über JNI um, sodass Java-Code die gespooften Werte liest.
- **Property-Hook (`motor_prop_hook`).** Präsentiert dem Prozess die gespooften Systemeigenschaften
  über ein Clean-Room-Remapping des Eigenschaftsbereichs pro Prozess (`prop_virtualizer`).
  Es ist ein Speicher-Remapping, kein Funktions-Hook, sodass es keinen Fußabdruck einer gehookten Funktion gibt.
- **resetprop (geräteweit).** Schreibt Systemeigenschaften nach Gruppe: Identität,
  Version, Boot-State, SELinux, adb/usb, Anti-Emulator, plus ein Bereinigungsdurchlauf. Die Boot-Skripte führen
  es aus. In einem bereichsbezogenen Modus werden die Gruppen Identität und Version weggelassen (Zygisk liefert sie
  prozessweise), die Gruppen Boot, Lock und SELinux bleiben global, damit das Gerät kohärent ist.
- **DRM / Widevine (`motor_drm`).** Hookt die `MediaDrm`-Methoden, die die Widevine-Sicherheitsstufe
  melden (`getSecurityLevel`, `getPropertyString`), und gibt die konfigurierte
  Stufe zurück. Die Hooks sind null-geprüft, sodass ein fehlerhaftes Profil anmutig degradiert, statt die App
  zum Absturz zu bringen. `drm_targets` lässt diese Engine auf ihrer eigenen App-Liste laufen, entkoppelt vom
  Haupt-Geltungsbereich.

## Lesen der Konfiguration

Der injizierte Prozess läuft in der SELinux-Domäne von Zygote, die standardmäßig nicht auf
`/data/adb` zugreifen kann. Das Modul liefert seine eigene `sepolicy.rule` mit, um das zu erlauben, und kann als
Fallback die Konfiguration über sein offenes Modulverzeichnis (`getModuleDir`) lesen, sodass es weiter
funktioniert, selbst wenn ein Zygisk-Build den Pfad nicht mehr gewährt. Die Datei wird mit einem kleinen
eingebetteten JSON-Parser (`jsmn`) geparst, eine Datei, die nicht parst, bedeutet, dass das Modul nichts spooft.

## Das Profil aktuell halten

`fingerprint-update.sh` aktualisiert die Build-Felder vom neuesten Google-Factory-Image,
über die WebUI oder einmal pro Boot. Es verwendet `curl`, wenn das Gerät eines hat, sonst das busybox
`wget` des Root-Managers, prüft eine Signatur auf allem, was es abruft, validiert jeden Wert vor der
Verwendung, geht nie rückwärts und wendet nichts an, wenn das Gerät oder der Build des Profils nicht
in der Liste steht. `android.os.Build` wird beim Zygote-Start geschrieben, sodass
neue Werte die Apps beim nächsten Neustart erreichen. Siehe [USER-GUIDE.md](USER-GUIDE.md) für die Benutzerseite
und [CONFIGURATION.md](CONFIGURATION.md) für die Felder.

## Warum die Android-Version standardmäßig nicht gespooft wird

`SDK_INT` / `ANDROID_VERSION` über das anzuheben, was das Framework der ROM wirklich ist, bringt Apps dazu,
APIs aufzurufen, die nicht existieren, was Googles Apps abstürzen lässt und das Telefon in einen
Softloop neu startet. Die Versionsgruppe ist daher standardmäßig aus und hinter
`spoof_version` abgesichert, und die SDK-Nummer wird nie über die echte angehoben, egal welche
Policy gilt.

Die Policy wird einmal pro Boot entschieden, vor zygote, durch `module/version.sh`, das sie nach
`/data/adb/COPG-VD/version.state` schreibt. Die Bibliothek und die Skripte lesen beide diese
Entscheidung. Die Regel, die aus einer Policy und einem Profil Werte macht, steht in derselben
Datei, mit einem Zwilling für die Bibliothek in `zygisk/version_rule.hpp`, und
`tests/version-rule-test.sh` prüft, dass beide immer übereinstimmen. Ein Start mit geänderter
Version läuft auf Probe: Muss der Kernprozess von Android erneut starten oder wird der Boot nie
abgeschlossen, kehrt die Policy zu `never` zurück, bis der Nutzer erneut wählt.

Das Modul liest die echte Version aus `/system/build.prop`, nie aus `getprop`, weil `getprop` genau
das ist, was es fälscht. Siehe die Falle in [USER-GUIDE.md](USER-GUIDE.md#the-android-version-trap).

<!-- doc-footer -->

---

> _Diese Dokumentation wurde mit Claude (Anthropic) erstellt und wird von VD171 gepflegt. Korrekturen und Verbesserungen sind willkommen, siehe [CONTRIBUTING.md](CONTRIBUTING.md)._
