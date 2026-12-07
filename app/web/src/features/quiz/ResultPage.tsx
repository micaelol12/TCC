import { Link } from 'react-router-dom'
import AxisBar from '../../components/AxisBar'
import { axisOrder } from '../../domain/axes'
import type { Profile } from '../../storage/localProfile'
import styles from '@8values/shared/styles/Cards.module.css'
import IdeologyMatch from '../../components/IdeologyMatch'
import { downloadProfile } from '@8values/shared/profile'
import ExtensionTransfer from './ExtensionTransfer'
import ConfirmAction from '@8values/shared/components/ConfirmAction'
import HelperText from '@8values/shared/components/HelperText'
import Actions from '@8values/shared/components/Actions'
import Button from '@8values/shared/components/Button'
import ProfileImport from './ProfileImport'

/** Apresenta o perfil e as ações de importação, exportação, transferência e exclusão. */
export default function ResultPage({ profile, stored, onDelete, onImport }: { profile: Profile | null; stored: boolean; onDelete: () => void; onImport: (profile: Profile) => void }) {
  return <main className="narrow flow"><div className="eyebrow">Meu resultado</div><h1>{profile ? 'Seus quatro eixos' : 'Meu resultado'}</h1>
    {profile ? <>
    <p className="muted">Os valores mostram sua posição em cada par de polos. O complemento de cada eixo soma 100.</p>
    {stored ? <p className="notice" role="status">Salvo somente neste navegador. Limpar os dados do site também remove este resultado.</p> : <p className="notice" role="status">Resultado em memória. Ele será perdido ao fechar ou recarregar esta página.</p>}
    <section className={styles.card} aria-labelledby="result-axes-heading"><h2 id="result-axes-heading" className="srOnly">Pontuação por eixo</h2>{axisOrder.map(axis => <AxisBar key={axis} axis={axis} score={profile.scores[axis]} />)}</section>
    <IdeologyMatch scores={profile.scores} source="test" />
    <ExtensionTransfer key={JSON.stringify(profile)} profile={profile} />
    <section className={`${styles.card} flow`} aria-labelledby="download-result-heading">
    <h2 id="download-result-heading">Salve seu resultado</h2>
    <Button variant="secondary" onClick={() => downloadProfile(profile)}>Baixar resultado</Button>
    <HelperText>O arquivo em formato JSON contém apenas os quatro resultados agregados e a versão do questionário. Você pode importá-lo neste site ou na extensão.</HelperText>
    </section>
    <section className={`${styles.card} flow`} aria-labelledby="result-actions-heading">
    <h2 id="result-actions-heading">Próximos passos</h2>
    <Actions><Link className="button" to="/analise">Analisar um texto</Link><Link className="button secondary" to="/teste">Refazer teste</Link><ConfirmAction label="Apagar meus dados locais" title="Apagar os dados deste site?"
      description="Seu resultado, as respostas do teste, o rascunho de texto e o histórico de análises deste site serão apagados. Arquivos baixados, o perfil da extensão e relatos já enviados serão mantidos. Esta ação não pode ser desfeita."
      confirmLabel="Sim, apagar dados do site" onConfirm={onDelete} /></Actions>
    <HelperText>Apagar os dados locais não remove relatos já enviados e armazenados no servidor.</HelperText>
    </section>
    <HelperText>Os percentuais descrevem suas respostas ao questionário e não são um diagnóstico político.</HelperText>
    </> : <><p>Você ainda não concluiu nem importou um teste neste navegador.</p><Link className="button" to="/teste">Fazer meu teste</Link></>}
    {!profile && <ProfileImport onImport={onImport} />}
  </main>
}
