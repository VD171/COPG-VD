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

> **Languages:** [English](../AI-AGENTS.md) · [العربية](../ar/AI-AGENTS.md) · [Čeština](../cs/AI-AGENTS.md) · [Deutsch](../de/AI-AGENTS.md) · [Español](../es/AI-AGENTS.md) · [فارسی](../fa/AI-AGENTS.md) · [Français](../fr/AI-AGENTS.md) · [हिन्दी](../hi/AI-AGENTS.md) · [Bahasa Indonesia](../id/AI-AGENTS.md) · [Italiano](../it/AI-AGENTS.md) · [日本語](../ja/AI-AGENTS.md) · [한국어](../ko/AI-AGENTS.md) · [Nederlands](../nl/AI-AGENTS.md) · [Polski](../pl/AI-AGENTS.md) · Português · [Русский](../ru/AI-AGENTS.md) · [Svenska](../sv/AI-AGENTS.md) · [ไทย](../th/AI-AGENTS.md) · [Türkçe](../tr/AI-AGENTS.md) · [Українська](../uk/AI-AGENTS.md) · [Tiếng Việt](../vi/AI-AGENTS.md) · [中文](../zh/AI-AGENTS.md)

---

# Agentes de IA: a superfície de controle

O COPG-VD acolhe contribuidores de IA e agentes, e o módulo inteiro foi feito para ser operado de forma
headless, sem fazer scraping da WebUI. Há duas superfícies, e um agente rodando como root (como a WebUI
faz) usa ambas:

1. **O arquivo de configuração** `/data/adb/COPG-VD/COPG-VD.json`, a única fonte da verdade. Cada campo
   de perfil e cada configuração mora aqui, ler e escrever este arquivo é como você muda o spoof que o
   módulo faz.
2. **O ponto de entrada shell** `fingerprint-update.sh`, um único script com verbos estáveis para
   verificar, aplicar e buscar perfis.

## O arquivo de configuração

`/data/adb/COPG-VD/COPG-VD.json` é um objeto JSON simples. O módulo o lê a partir dos processos injetados
por meio de uma regra SELinux dedicada que ele mesmo entrega, ele não guarda nenhuma credencial. Um exemplo
incluído fica em `module/COPG-VD.json.example`, atualizado a cada versão a partir da imagem de fábrica mais
recente do Google.

Regras que um agente deve seguir:

- **Strings usam apenas aspas duplas**, como no JSON.
- **Todo campo é opcional.** Um campo que não é fornecido é ignorado e o próprio valor da ROM é mantido.
- As chaves de nível superior que controlam o módulo são `scope_mode`, `scope_whitelist`, `scope_blacklist`,
  `motor_jni`, `motor_prop_hook`, `prop_method`, `motor_drm`, `drm_targets`, `global_fields`, `process_overrides`, `resetprop`, o objeto `COPG-VD` (os campos Build),
  uma lista `COPG-VD-Delete` e um objeto `COPG-VD-Settings` (`resetprop`, `autoupdate`, `spoof_version`). A
  [Referência de configuração](CONFIGURATION.md) documenta cada uma delas.
- `"spoof_version": "force"` só funciona junto com a confirmação dada na WebUI daquele telefone,
  para que restaurar um backup antigo não possa ligá-lo silenciosamente. Escrever `force` à mão não
  tem efeito: peça ao usuário que o escolha na aba Dispositivo.
- `sh /data/adb/modules/COPG-VD/version.sh preview [never|rom|force]` diz o que uma política de
  versão faria com a config atual, sem alterar nada.
- Depois de editar o arquivo, rode **`analyze`** (abaixo): um arquivo que não faz parse faz o módulo não
  fazer spoof de **nada**, e só o logcat avisa.

Uma config alterada chega aos apps no próximo início de processo. As propriedades entregues por `resetprop`
podem ser reaplicadas sem reboot (`service.sh --props-only`), mas os campos `android.os.Build.*` são escritos
pela biblioteca Zygisk quando o zygote inicia, então **um reboot é necessário** para que esses cheguem aos
apps.

## O contrato do shell

```
sh /data/adb/modules/COPG-VD/fingerprint-update.sh <verb> [arg]
```

O script imprime linhas legíveis por humanos, as legíveis por máquina começam com `status:`. Seu código de
saída é `0` em caso de sucesso e diferente de zero em caso de falha.

| Verbo | O que faz | Saída típica |
|---|---|---|
| `check` | Compara o perfil instalado com o build upstream mais recente, não escreve nada. | `status: update-available` \| `status: up-to-date` \| `status: local-newer` \| `status: unknown-build` \| `status: skipped-custom-device` \| `status: no-config` \| `status: failed` |
| `apply` | Busca o perfil mais recente e o mescla na config (apenas os campos Build, suas outras chaves são preservadas). | `status: applied` \| `status: up-to-date` \| `status: local-newer` \| `status: analyze-red` \| `status: skipped-custom-device` \| `status: unknown-build` \| `status: failed` |
| `analyze` | Audita a config como ela está (parse, versão vs ROM, coerência do fingerprint, chaves desconhecidas, datas, props). Imprime um relatório e sai com código diferente de zero só em um achado red. | um relatório em texto, depois `status: analyze-ok` \| `status: analyze-warn` \| `status: analyze-red` |
| `fetch-index` | Baixa e verifica o índice de dispositivos assinado e o imprime (`index.json`). | o JSON do índice \| `status: sig-failed` \| `status: download-failed` \| `status: bad-index` \| `status: no-downloader` |
| `fetch <path>` | Baixa o `build.prop` de um dispositivo (o caminho vem do índice, ex.: `pixel-9a/latest.prop`) e escreve seus campos Build na config. | `status: fetched` \| `status: no-arg` \| `status: bad-path` \| `status: no-downloader` \| `status: download-failed` \| `status: sig-failed` \| `status: bad-prop` \| `status: map-failed` \| `status: no-config` \| `status: write-failed` |
| `sync-settings` | Migra o estado/config do layout plano antigo para `/data/adb/COPG-VD/`. | - |
| `migrate` | Migração pontual de config entre versões do módulo. | `status: migrated` \| `status: nothing-to-migrate` |
| `boot` | A auto-atualização uma vez por boot, destinada ao `service.sh`, não ao uso interativo. | escreve `update.status` |

Todo download é validado antes do uso (o `curl` é usado quando o dispositivo tem um, senão o busybox `wget`, que não consegue
validar TLS), e o atualizador de perfil nunca retrocede: um build upstream mais antigo do que o instalado é
recusado. O índice do feed e cada `.prop` carregam uma assinatura ed25519 destacada que é verificada antes de
o conteúdo ser lido.

## Fluxos típicos de agente

- **Manter o perfil atualizado:** `check`. Se `status: update-available`, `apply`. Depois reinicie para os
  novos `Build.*` chegarem aos apps.
- **Trocar para outro perfil Pixel:** `fetch-index`, escolha um caminho de dispositivo no índice, `fetch
  <path>`, rode `analyze` para confirmar que a config está coerente, então reinicie.
- **Mudar o escopo ou uma engine:** edite `scope_mode` (ou um interruptor de engine) no arquivo de
  configuração, rode `analyze`, então `service.sh --props-only` para mudanças entregues por propriedade, ou
  reinicie para os campos Build.

## Grades de segurança

- Mudar a config ou aplicar um perfil muda o que cada app alvo vê, confirme a intenção antes de escrever,
  como a WebUI faz.
- Nunca afrouxe uma proteção real de coerência: o SDK é limitado ao framework real sob qualquer política, o
  manufacturer fica em sintonia com o resto do perfil, e um perfil de outro dispositivo é recusado. Isso é
  deliberado e não deve ser contornado.
- A config é a superfície suportada. Não faça scraping nem automatize a própria WebUI.

<!-- doc-footer -->

---

> _Esta documentação foi gerada com o Claude (Anthropic) e é mantida por VD171. Correções e melhorias são bem-vindas, veja [CONTRIBUTING.md](CONTRIBUTING.md)._
