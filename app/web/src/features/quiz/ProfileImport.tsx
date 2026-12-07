import { useState } from 'react'
import { saveProfile, validateProfile, type Profile } from '../../storage/localProfile'
import styles from '@8values/shared/styles/Cards.module.css'
import HelperText from '@8values/shared/components/HelperText'

/** Valida e salva o arquivo exportado quando ainda não há resultado local do teste. */
export default function ProfileImport({ onImport }: { onImport: (profile: Profile) => void }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function importFile(file?: File) {
    if (!file) return
    setBusy(true); setError('')
    try {
      if (file.size > 10000) throw new Error('Arquivo de perfil acima do limite de 10 KB.')
      let contents: unknown
      try { contents = JSON.parse(await file.text()) }
      catch { throw new Error('Não foi possível ler este JSON. Selecione o arquivo obtido em “Baixar resultado”.') }
      const profile = validateProfile(contents)
      if (!profile) throw new Error('Resultado inválido ou de outra versão do questionário. Selecione um JSON obtido em “Baixar resultado”.')
      if (!saveProfile(profile)) throw new Error('Não foi possível salvar o resultado. Verifique as permissões de armazenamento do navegador e tente novamente.')
      onImport(profile)
    } catch (err) { setError(err instanceof Error ? err.message : 'Não foi possível importar o resultado.') }
    finally { setBusy(false) }
  }

  return <section id="importar-resultado" className={styles.card} aria-labelledby="import-profile-heading" aria-busy={busy}>
    <h2 id="import-profile-heading">Importar resultado do teste</h2>
    <HelperText id="import-profile-help">Selecione o JSON obtido em “Baixar resultado”. O resultado será salvo neste navegador.</HelperText>
    <label htmlFor="profile-file">Arquivo JSON do teste</label>
    <input id="profile-file" type="file" accept="application/json,.json" disabled={busy} aria-describedby="import-profile-help"
      onChange={event => { void importFile(event.target.files?.[0]); event.target.value = '' }} />
    {busy && <p role="status">Importando resultado…</p>}
    {error && <p className="error" role="alert">{error}</p>}
  </section>
}
