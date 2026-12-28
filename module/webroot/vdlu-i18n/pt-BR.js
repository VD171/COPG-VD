/* VDLU widget, tradução pt-BR. Inclua ANTES do vdlu.js e passe no init:
 *   <script src="i18n/pt-BR.js"></script>
 *   VDLU.init({ ..., i18n: window.VDLU_I18N_PT_BR });
 * Chaves ausentes caem no default inglês (merge parcial é ok). */
window.VDLU_I18N_PT_BR = {
  ph_diff: 'Analisando', ph_fetch: 'Baixando', ph_apply: 'Aplicando', ph_delete: 'Removendo', ph_commit: 'Verificando',
  st_PLANNED: 'Planejado', st_FETCHING: 'Baixando', st_FETCHED: 'Baixado', st_APPLYING: 'Aplicando',
  st_APPLIED_LIVE: 'Aplicado (ao vivo)', st_PENDING_REBOOT: 'Aguardando reinício', st_DONE: 'Concluído', st_ERROR: 'Erro',
  processing: 'Processando', updating: 'Atualizando', close: 'Fechar', ok: 'OK', cancel: 'Cancelar',
  bannerReboot: 'Reinicie para ativar a nova <code>.so</code>',
  appliedV: 'aplicado', updated: 'Atualizado', allVerified: 'tudo verificado',
  appliedLive: 'aplicado (ao vivo)', appliedShort: 'Aplicado', needRebootSo: 'falta ativar a <code>.so</code> ao reiniciar',
  error: 'Erro', engineFail: 'falha no engine', retry: 'Tentar de novo',
  cancelled: 'Cancelado', applied: 'aplicados', resumable: 'retomável', resume: 'Retomar',
  starting: 'Iniciando…', startFail: 'Falha ao iniciar',
  cancelling: 'Cancelando…', cancellingSub: 'parando no próximo ponto seguro',
  resuming: 'Retomando…', resumeFail: 'Falha ao retomar',
  noResponse: 'Sem resposta', noResponseSub: 'o engine não iniciou ou terminou sem deixar registro',
  checkBtn: 'Procurar atualização', updateNow: 'Atualizar agora', automation: 'Automação',
  onOpen: 'Ao abrir a WebUI', onOpenSub: 'Executa o VDLU em segundo plano (aplica ao vivo, prepara a <code>.so</code> para o reinício).',
  onReboot: 'Ao reiniciar', onRebootSub: 'Aplica tudo na inicialização, inclusive a <code>.so</code>, sem reinício extra.',
  source: 'Fonte', saveSource: 'Salvar fonte', savedDot: 'Salvo.',
  savedToast: 'salvo', saveFail: 'falha ao salvar', sourceSaved: 'fonte salva',
  searching: 'Procurando…', upToDate: 'Atualizado', nothingNew: 'nada novo',
  updateAvail: 'Atualização disponível', install: 'instalar', fileOne: 'arquivo', fileFew: 'arquivos', fileMany: 'arquivos',
  requiresReboot: 'requer reinício', checkFail: 'Falha na verificação', offline: 'Offline', busy: 'Uma verificação já está em andamento', ksuUnavailable: 'API do KSU indisponível',
  pendingUpdate: 'Atualização pendente', notNow: 'Agora não', srcPlaceholder: 'https://…/<módulo>',
  ahead: 'Mais novo que o feed', aheadSub: 'sua versão está à frente da atualização publicada',
  bootRetryEvery: 'Repetir na inicialização a cada (s)', bootRetryUpTo: 'Repetir na inicialização até (min)',
  bootRetryHint: 'Se o aparelho inicia offline, continua tentando buscar o manifesto. 0 min = desligado.',
  bootstrapping: 'Preparando o atualizador…', bootstrapSub: 'download único do buscador',
  bootstrapFail: 'Não foi possível preparar o atualizador',
  silentUpdate: 'Atualização silenciosa', silentUpdateSub: 'Aplica as atualizações em segundo plano sem mostrar a barra de reinício.',
  deferred: 'Download adiado', deferredSub: 'aguardando a rede permitida, retoma na próxima verificação', deferredBusy: 'o módulo está ocupado, retoma na próxima verificação',
  netPolicy: 'Rede', netAny: 'Wi-Fi e dados móveis', netWifi: 'Somente Wi-Fi', netMobile: 'Somente dados móveis'
};
