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

> **Languages:** [English](../USER-GUIDE.md) · [العربية](../ar/USER-GUIDE.md) · [Čeština](../cs/USER-GUIDE.md) · Deutsch · [Español](../es/USER-GUIDE.md) · [فارسی](../fa/USER-GUIDE.md) · [Français](../fr/USER-GUIDE.md) · [हिन्दी](../hi/USER-GUIDE.md) · [Bahasa Indonesia](../id/USER-GUIDE.md) · [Italiano](../it/USER-GUIDE.md) · [日本語](../ja/USER-GUIDE.md) · [한국어](../ko/USER-GUIDE.md) · [Nederlands](../nl/USER-GUIDE.md) · [Polski](../pl/USER-GUIDE.md) · [Português](../pt/USER-GUIDE.md) · [Русский](../ru/USER-GUIDE.md) · [Svenska](../sv/USER-GUIDE.md) · [ไทย](../th/USER-GUIDE.md) · [Türkçe](../tr/USER-GUIDE.md) · [Українська](../uk/USER-GUIDE.md) · [Tiếng Việt](../vi/USER-GUIDE.md) · [中文](../zh/USER-GUIDE.md)

---

# Benutzerhandbuch

COPG-VD schreibt den Geräte-Fingerprint und den Build so um, dass die von dir gewählten Apps
ein Pixel statt deines echten Geräts sehen. Dieses Handbuch führt dich von der Installation zu
einer funktionierenden Einrichtung und durch die Entscheidungen unterwegs. Zu jedem Feld und
Wert siehe [CONFIGURATION.md](CONFIGURATION.md), wie es intern funktioniert, siehe [ARCHITECTURE.md](ARCHITECTURE.md).

## Installation

1. Flashe das Zip in KernelSU, APatch oder Magisk und starte neu.
2. Zygisk muss aktiv sein (eingebaut, oder ReZygisk / Zygisk Next). Magisk-Nutzer: Zygisk aktivieren.
3. Das Modul bringt ein Pixel-Profil mit, sodass direkt nach dem Neustart der Google-Play-Stack
   bereits dieses Pixel sieht. Mit einem funktionierenden Fingerprint brauchst du weder
   PlayIntegrityFix noch GooglePhotosUnlimited.

Öffne die WebUI aus deinem Root-Manager, um das Modul zu steuern. Magisk-Nutzer öffnen sie mit
[KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) oder [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) oder [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases). Alles lässt sich
auch direkt in `/data/adb/COPG-VD/COPG-VD.json` bearbeiten.

## Wer die Täuschung sieht (Geltungsbereich)

`scope_mode` entscheidet, welche Prozesse die gefälschte Identität erhalten. In einem Scope-Modus
wird die Identität pro Prozess durch Zygisk ausgeliefert und **gelangt nicht** über globale
Properties in den Rest des Systems.

| Modus | Wer die Täuschung erhält |
|---|---|
| `playstore` (Standard) | Nur der Play-Stack: Google Play services, sein instabiler Prozess und der Play Store. |
| `global` | Das gesamte Gerät: jeder Prozess. |
| `whitelist` | Nur die in `scope_whitelist` aufgeführten Apps. |
| `blacklist` | Jede App außer den in `scope_blacklist` aufgeführten. |

Beginne mit `playstore`. Es ist die leichteste Option und hält die Täuschung von unbeteiligten
Apps fern.

## Die Motoren

Jeder Motor ist unabhängig und kann abgeschaltet werden. Build-Felder und resetprop sind standardmäßig an,
der Property-Hook und DRM sind aus.

- **Build-Felder (`motor_jni`)**: schreibt `android.os.Build.*` in den anvisierten
  Prozessen um. Das ist, was die meisten Apps lesen.
- **Property-Hook (`motor_prop_hook`)**: präsentiert den anvisierten Prozessen die
  gefälschten System-Properties, über ein Clean-Room-Remapping des Property-Bereichs pro Prozess
  (kein Funktions-Hook). Standardmäßig aus: schalte ihn im Tab Spoofing ein (`"prop_method": "mmap"`).
- **resetprop**: schreibt die System-Properties geräteweit um, gruppenweise (Identität,
  Version, Boot-State, SELinux, adb/usb, Anti-Emulator und ein Aufräumdurchlauf). In einem
  Scope-Modus bleiben die Gruppen Identität und Version aus dem geräteweiten Durchlauf heraus
  (Zygisk liefert sie pro Prozess), die Gruppen Boot, Lock und SELinux bleiben global. Schalte
  es in `COPG-VD-Settings.resetprop` um.
- **DRM / Widevine (`motor_drm`, standardmäßig aus)**: meldet Apps, die es lesen, eine
  gewählte Widevine-Sicherheitsstufe (L1 oder L3). Siehe Abschnitt DRM unten.

## Den Fingerprint frisch halten

Ein Fingerprint altert: Google rotiert die Werks-Images, und ein alter verliert langsam an Wert.
`fingerprint-update.sh` hält deinen aktuell, aus dem neuesten Google-Werks-Image.

- Aus der WebUI (Tab Werkzeuge): **Nach Update suchen** und **Jetzt aktualisieren**.
- Von selbst, **einmal pro Boot**: **JSON beim Start automatisch aktualisieren** (standardmäßig an). Es läuft im
  Hintergrund, versucht es etwa zehn Minuten lang immer wieder, weil das WLAN beim Boot meist
  noch nicht steht, und verzögert den Boot nie.
- Es schreibt nur die Build-Felder um (Fingerprint, ID, Display, Incremental, Timestamp, Security
  Patch, Preview-SDK, SDK-Fingerprint, UUID, Host, User). Alles von dir Angepasste bleibt erhalten, und der vorherige
  Inhalt wird als `.bak` gespeichert.
- Es geht nie rückwärts (ein älterer Upstream-Build wird abgelehnt). Ein Profil eines anderen Pixel
  wird innerhalb seines eigenen Kanals aktualisiert, der über seinen exakten Build gefunden wird. Wenn das Gerät
  oder der Build nicht in der Liste steht, wird nichts angewandt: ein Pixel-Fingerprint auf einem anderen
  Profil ist schlimmer als ein alter.
- `resetprop` wird direkt nach einem Update erneut angewandt, aber `android.os.Build` wird beim
  Zygote-Start geschrieben, also **starte neu**, damit neue Werte die Apps erreichen. Log:
  `/data/adb/COPG-VD/update.log`.

<a id="the-android-version-trap"></a>

## Die Android-Versions-Falle

Das Schwierigste, richtig hinzubekommen. `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` und `CODENAME`
beschreiben **deine ROM**, nicht das Gerät, das du vortäuschst. Apps zu sagen, das SDK sei neuer
als das Framework wirklich ist, lässt sie APIs aufrufen, die nicht existieren: Googles Apps
stürzen ab, das Telefon startet neu, und es beginnt von vorn. Der Boot selbst wird abgeschlossen,
es ist also ein **Softloop**, der nichts in den Boot-Logs hinterlässt.

Diese Felder sind nicht in der mitgelieferten Konfiguration, und der Updater schreibt sie nie.
**Android-Version spoofen** (`COPG-VD-Settings.spoof_version`) entscheidet, ob sie überhaupt greifen:

- `never` (Standard): die eigene Version der ROM wird verwendet.
- `rom`: wendet die Version aus dem Profil an, wenn sie gleich oder älter als die der ROM ist. Die
  vier Felder werden zusammen angewendet oder gar nicht. Eines davon genügt, der Rest wird ergänzt,
  und Werte, die nicht zusammenpassen (Android 15 mit SDK 33), werden abgelehnt.
- `force`: wendet Version und Codename genau so an, wie sie im Profil stehen, auch wenn sie neuer
  als die ROM sind. Apps können widersprüchliche Werte bemerken, und Googles Apps können abstürzen.
  Es bleibt aktiv, bis du es änderst.

Die SDK-Nummer liegt nie über der der ROM, egal welche Auswahl. Der Tab Gerät zeigt vor dem
Neustart, was jede Auswahl bewirken würde, und **Analysieren** erklärt, warum eine Version nicht
angewendet wird.

**Es macht sich selbst rückgängig.** Ein Start mit geänderter Version läuft in den ersten Minuten
auf Probe. Wenn das Telefon in einen Softloop gerät oder nicht fertig startet, kehrt das Modul zu
`never` zurück und die WebUI weist darauf hin. Tippe auf **Erneut versuchen**, um es noch einmal
zu versuchen.

Die echte Version wird aus `/system/build.prop` gelesen, nie aus `getprop` (genau das, was dieses
Modul fälscht). `force` braucht zusätzlich die Bestätigung in der WebUI dieses Telefons, sodass das
Wiederherstellen eines alten Backups es nicht hinter deinem Rücken einschalten kann.

## DRM / Widevine

Standardmäßig aus (`motor_drm`). Wenn an, meldet es Apps, die es lesen, eine gewählte
Widevine-Stufe, `DRM_SECURITY_LEVEL` (`L1` oder `L3`).

Standardmäßig folgt die DRM-Täuschung dem `scope_mode`. Um sie stattdessen auf eine bestimmte
App-Menge anzuwenden, unabhängig vom Haupt-Scope, liste sie in `drm_targets`. Das Modul bleibt
dann in einer aufgeführten App **nur** für den DRM-Hook geladen, selbst wenn diese App außerhalb
des Haupt-Scopes liegt, eine leere oder fehlende Liste bedeutet, dem Scope zu folgen. Dies
erfordert einen Scope-Modus (nicht `global`) und greift beim nächsten **Neustart**.

## Analysieren: prüfe deine Konfiguration

**Analysieren** in der WebUI (oder `fingerprint-update.sh analyze`) prüft die Konfiguration im
aktuellen Zustand und sagt dir, was falsch ist, bevor es eine App tut:

- die Version gegen die ROM (würde es einen Softloop auslösen?),
- ob die Datei noch parst (eine kaputte lässt das Modul **nichts** vortäuschen, und nur logcat
  würde es verraten),
- ob der Fingerprint mit den Feldern um ihn herum übereinstimmt,
- Schlüssel, die das Modul nicht liest, verdächtige Daten, und ob die Live-Properties bereits
  tragen, was die Konfiguration verlangt.

Führe es jedes Mal aus, wenn du die Konfiguration von Hand bearbeitest.

## Die WebUI

Optional, aber der einfache Weg, alles zu steuern. Sechs Tabs:

- **Info**: Modul- und Versionsinfo.
- **Gerät**: jedes Build-Feld, pro Zustand gesetzt und nach Kategorie gruppiert.
- **Spoofing**: Geltungsbereich-Modus und die Motor-Schalter.
- **System**: die resetprop-Gruppen.
- **Werkzeuge**: Analysieren, Nach Update suchen, Jetzt aktualisieren, Pixel-Profil abrufen, Backup/Wiederherstellen, das
  Auto-Update beim Boot, das Live-Log und der Diagnose-Bericht (ein Knopf, um alles für einen Fehlerbericht Nützliche zu lesen und zu exportieren).
- **Updates**: Updates des Moduls selbst, hier geprüft und angewendet.

Alles, was es braucht, wird im Modul mitgeliefert. Nur seine Update-Funktionen gehen ins Internet, wenn du sie nutzt.

## Fehlerbehebung

- **Eine App sieht weiterhin das echte Gerät.** Prüfe den Scope: in `playstore` ist nur der
  Play-Stack abgedeckt. Bestätige, dass die Konfiguration parst (führe Analysieren aus). Nach dem
  Ändern von Engines, `drm_targets` oder dem Profil **starte neu**: Zygisk liest den Scope beim
  Zygote-Start.
- **Google Play sieht weiterhin das alte Profil.** Stelle sicher, dass der Fingerprint frisch ist
  (Nach Update suchen) und dass `SECURITY_PATCH` in `global_fields` steht, damit er geräteweit
  kohärent bleibt. Starte die Google Play services neu, damit sie das Profil erneut lesen.
- **Das Telefon geht nach dem Aktivieren des Versions-Spoofings in einen Softloop.** Das ist die
  Android-Versions-Falle oben. Das Modul bemerkt es und kehrt von selbst zu `never` zurück. Bei
  einer älteren Version des Moduls setze `spoof_version` von Hand auf `never` zurück.
- **Die WebUI öffnet sich auf Magisk nicht.** Nutze [KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) oder [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) oder [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases).

<!-- doc-footer -->

---

> _Diese Dokumentation wurde mit Claude (Anthropic) erstellt und wird von VD171 gepflegt. Korrekturen und Verbesserungen sind willkommen, siehe [CONTRIBUTING.md](CONTRIBUTING.md)._
