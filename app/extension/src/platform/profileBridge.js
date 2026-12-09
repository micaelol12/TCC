// Script de conteúdo independente, sem importações, leitura de dados da página ou transferência automática.
(() => {
  const origin = __WEB_ORIGIN__
  const variant = __BRIDGE_VARIANT__
  // Os padrões de correspondência ignoram as portas; exige também aqui a origem configurada.
  if (location.origin !== origin || window !== window.top) return
  window.addEventListener('message', async event => {
    const data = event.data
    if (event.source !== window || event.origin !== origin || data?.type !== '8values:save-profile' ||
      typeof data.requestId !== 'string' || data.requestId.length > 100 || (data.variant ?? 'standard') !== variant) return
    let response
    try {
      response = await chrome.runtime.sendMessage({ type: data.type, variant, profile: data.profile, permanent: data.permanent })
    } catch {
      response = { ok: false, error: 'A conexão com a extensão foi interrompida. Recarregue esta página e tente novamente.' }
    }
    window.postMessage({ type: '8values:save-profile-result', variant, requestId: data.requestId,
      ok: response?.ok === true, error: response?.error }, origin)
  })
})()
