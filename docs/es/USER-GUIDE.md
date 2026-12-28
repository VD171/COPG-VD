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

> **Languages:** [English](../USER-GUIDE.md) · [العربية](../ar/USER-GUIDE.md) · [Čeština](../cs/USER-GUIDE.md) · [Deutsch](../de/USER-GUIDE.md) · Español · [فارسی](../fa/USER-GUIDE.md) · [Français](../fr/USER-GUIDE.md) · [हिन्दी](../hi/USER-GUIDE.md) · [Bahasa Indonesia](../id/USER-GUIDE.md) · [Italiano](../it/USER-GUIDE.md) · [日本語](../ja/USER-GUIDE.md) · [한국어](../ko/USER-GUIDE.md) · [Nederlands](../nl/USER-GUIDE.md) · [Polski](../pl/USER-GUIDE.md) · [Português](../pt/USER-GUIDE.md) · [Русский](../ru/USER-GUIDE.md) · [Svenska](../sv/USER-GUIDE.md) · [ไทย](../th/USER-GUIDE.md) · [Türkçe](../tr/USER-GUIDE.md) · [Українська](../uk/USER-GUIDE.md) · [Tiếng Việt](../vi/USER-GUIDE.md) · [中文](../zh/USER-GUIDE.md)

---

# Guía del usuario

COPG-VD reescribe la huella del dispositivo y el build para que las apps que elijas vean
un Pixel en lugar de tu dispositivo real. Esta guía te lleva desde la instalación hasta una
configuración funcional, y a través de las decisiones del camino. Para cada campo y valor,
consulta [CONFIGURATION.md](CONFIGURATION.md), para saber cómo funciona por dentro, consulta
[ARCHITECTURE.md](ARCHITECTURE.md).

## Instalación

1. Flashea el zip en KernelSU, APatch o Magisk y reinicia.
2. Zygisk debe estar activo (integrado, o ReZygisk / Zygisk Next). Usuarios de Magisk: activa Zygisk.
3. El módulo incluye un perfil de Pixel, así que justo después del reinicio el stack de
   Google Play ya ve ese Pixel. Con una huella funcional no necesitas PlayIntegrityFix ni
   GooglePhotosUnlimited.

Abre la WebUI desde tu gestor de root para controlar el módulo. Los usuarios de Magisk la
abren con [KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) o [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) o [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases). Todo
también puede editarse directamente en `/data/adb/COPG-VD/COPG-VD.json`.

## Quién ve el spoof (alcance)

`scope_mode` decide qué procesos reciben la identidad falsificada. En un modo con alcance
acotado, la identidad se entrega por proceso mediante Zygisk y **no** se filtra al resto del
sistema a través de propiedades globales.

| Modo | Quién recibe el spoof |
|---|---|
| `playstore` (predeterminado) | Solo el stack de Play: Google Play services, su proceso inestable y la Play Store. |
| `global` | Todo el dispositivo: cada proceso. |
| `whitelist` | Solo las apps listadas en `scope_whitelist`. |
| `blacklist` | Cada app excepto las de `scope_blacklist`. |

Empieza con `playstore`. Es la opción más ligera y mantiene el spoof lejos de las apps no
relacionadas.

## Los motores

Cada motor es independiente y se puede apagar. Los campos Build y resetprop están activados de
forma predeterminada, el hook de propiedades y DRM están desactivados.

- **Campos Build (`motor_jni`)**: reescribe `android.os.Build.*` en los procesos objetivo.
  Esto es lo que leen la mayoría de las apps.
- **Hook de prop (`motor_prop_hook`)**: presenta las propiedades del sistema
  falsificadas a los procesos objetivo, mediante un remapeo clean-room por proceso del área
  de propiedades (sin hook de función). Desactivado de forma predeterminada: actívalo en la
  pestaña Spoofing (`"prop_method": "mmap"`).
- **resetprop**: reescribe las propiedades del sistema en todo el dispositivo, por grupo
  (identidad, versión, estado de arranque, SELinux, adb/usb, anti-emulador y una pasada de
  limpieza). En un modo con alcance acotado, los grupos de identidad y versión quedan fuera
  de la pasada en todo el dispositivo (Zygisk los entrega por proceso), los grupos de
  arranque, bloqueo y SELinux permanecen globales. Actívalo o desactívalo en
  `COPG-VD-Settings.resetprop`.
- **DRM / Widevine (`motor_drm`, desactivado de forma predeterminada)**: informa de un
  nivel de seguridad Widevine elegido (L1 o L3) a las apps que lo leen. Consulta la sección
  de DRM más abajo.

## Mantener la huella fresca

Una huella envejece: Google rota las imágenes de fábrica, y una antigua pierde valor poco a
poco. `fingerprint-update.sh` mantiene la tuya actualizada, desde la imagen de fábrica de
Google más reciente.

- Desde la WebUI (pestaña Herramientas): **Buscar actualización** y **Actualizar ahora**.
- Por sí solo, **una vez por arranque**: **Actualizar JSON al arrancar** (activado de forma
  predeterminada). Se ejecuta en segundo plano, sigue reintentando durante unos diez
  minutos porque el wifi normalmente aún no está disponible en el arranque, y nunca retrasa
  el arranque.
- Solo reescribe los campos build (fingerprint, ID, display, incremental, timestamp, parche de
  seguridad, preview SDK, fingerprint del SDK, UUID, host, user). Todo lo que personalizaste se
  conserva, y el contenido anterior se guarda como `.bak`.
- Nunca retrocede (un build de upstream más antiguo se rechaza). Un perfil de otro Pixel se
  actualiza dentro de su propio canal, que se localiza por su build exacto. Si el dispositivo o
  el build no están en la lista no aplica nada: una huella de Pixel en otro perfil es peor que una
  antigua.
- `resetprop` se vuelve a aplicar justo después de una actualización, pero
  `android.os.Build` se escribe cuando arranca zygote, así que **reinicia** para que los
  nuevos valores lleguen a las apps. Log: `/data/adb/COPG-VD/update.log`.

<a id="the-android-version-trap"></a>

## La trampa de la versión de Android

Lo más difícil de acertar. `ANDROID_VERSION`, `SDK_INT`, `SDK_FULL` y `CODENAME` describen
**tu ROM**, no el dispositivo que falsificas. Decirle a las apps que el SDK es más nuevo de
lo que realmente es el framework hace que llamen a APIs que no existen: las apps de Google se
caen, el teléfono se reinicia y empieza de nuevo. El arranque en sí se completa, así que es
un **softloop** que no deja nada en los logs de arranque.

Estos campos no están en la configuración incluida y el actualizador nunca los escribe.
**Spoofear la versión de Android** (`COPG-VD-Settings.spoof_version`) decide si se aplican siquiera:

- `never` (predeterminado): se usa la propia versión de la ROM.
- `rom`: aplica la versión del perfil cuando es igual o más antigua que la de la ROM. Los cuatro
  campos se aplican juntos o no se aplica ninguno. Basta con uno de ellos, el resto se completa, y
  los valores que no se corresponden (Android 15 con SDK 33) se rechazan.
- `force`: aplica la versión y el codename exactamente como están en el perfil, incluso más nuevos
  que los de la ROM. Las apps pueden notar valores que no concuerdan, y las apps de Google pueden
  fallar. Sigue activado hasta que lo cambies.

El número de SDK nunca supera el de la ROM, sea cual sea la opción. La pestaña Dispositivo muestra lo que
haría cada opción antes de que reinicies, y **Analizar** explica por qué una versión no se aplica.

**Se deshace solo.** Un arranque con una versión cambiada está a prueba durante sus primeros
minutos. Si el teléfono entra en softloop o no termina de arrancar, el módulo vuelve a `never` y la
WebUI lo indica. Toca **Reintentar** para volver a intentarlo.

La versión real se lee de `/system/build.prop`, nunca de `getprop` (que es justo lo que este módulo
falsifica). `force` también necesita la confirmación dada en la WebUI de ese teléfono, de modo que
restaurar una copia de seguridad antigua no puede activarlo a tus espaldas.

## DRM / Widevine

Desactivado de forma predeterminada (`motor_drm`). Cuando está activado, informa de un nivel
Widevine elegido, `DRM_SECURITY_LEVEL` (`L1` o `L3`), a las apps que lo leen.

De forma predeterminada el spoof de DRM sigue a `scope_mode`. Para aplicarlo en cambio a un
conjunto específico de apps, independientemente del alcance principal, lístalas en
`drm_targets`. El módulo entonces permanece cargado en una app listada **solo** para el hook
de DRM, incluso cuando esa app está fuera del alcance principal, una lista vacía o ausente
significa seguir el alcance. Esto necesita un modo con alcance acotado (no `global`) y surte
efecto en el siguiente **reinicio**.

## Analizar: comprueba tu configuración

**Analizar** en la WebUI (o `fingerprint-update.sh analyze`) audita la configuración tal como
está y te dice qué está mal antes de que lo haga una app:

- la versión frente a la ROM (¿causaría un softloop?),
- si el archivo aún se parsea (uno roto hace que el módulo no falsifique **nada**, y solo
  logcat lo diría),
- si la huella concuerda con los campos a su alrededor,
- claves que el módulo no lee, fechas sospechosas, y si las propiedades activas ya llevan lo
  que pide la configuración.

Ejecútalo siempre que edites la configuración a mano.

## La WebUI

Opcional, pero la forma fácil de controlar todo. Seis pestañas:

- **Acerca de**: información del módulo y la versión.
- **Dispositivo**: cada campo build, establecido por estado y agrupado por categoría.
- **Spoofing**: el modo de alcance y los interruptores de los motores.
- **Sistema**: los grupos de resetprop.
- **Herramientas**: Analizar, Buscar actualización, Actualizar ahora, Obtener perfil de Pixel,
  Backup/Restaurar, la autoactualización en el arranque, el log en vivo, y el informe de
  Diagnóstico (un botón para leer y exportar todo lo útil para un reporte de error).
- **Actualizaciones**: las actualizaciones del propio módulo, se buscan y se aplican aquí.

Todo lo que necesita viene dentro del módulo. Solo sus funciones de actualización acceden a internet cuando las usas.

## Solución de problemas

- **Una app sigue viendo el dispositivo real.** Comprueba el alcance: en `playstore` solo
  está cubierto el stack de Play. Confirma que la configuración se parsea (ejecuta Analizar).
  Después de cambiar los motores, `drm_targets` o el perfil, **reinicia**: Zygisk lee el
  alcance cuando arranca zygote.
- **Google Play sigue viendo el perfil antiguo.** Asegúrate de que la huella está fresca (Buscar actualización) y
  de que el `SECURITY_PATCH` está en `global_fields` para que se mantenga coherente en todo
  el dispositivo. Reinicia Google Play services para que vuelva a leer el perfil.
- **El teléfono entra en softloop tras activar el spoof de versión.** Esa es la trampa de la versión
  de Android de arriba. El módulo lo detecta y vuelve a `never` por sí solo. En una versión anterior
  del módulo, vuelve a poner `spoof_version` en `never` a mano.
- **La WebUI no se abre en Magisk.** Usa [KsuWebUIStandalone](https://github.com/KOWX712/KsuWebUIStandalone/releases) o [WebUI-X Portable](https://github.com/MMRLApp/WebUI-X-Portable/releases) o [STingerLab-SN](https://github.com/dnascorpionofficial/STingerLab-SN/releases).

<!-- doc-footer -->

---

> _Esta documentación se generó con Claude (Anthropic) y la mantiene VD171. Las correcciones y mejoras son bienvenidas, consulta [CONTRIBUTING.md](CONTRIBUTING.md)._
