import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Actions from './Actions'
import Button from './Button'

type Props = {
  label: string; title: string; description: string; confirmLabel: string;
  onConfirm: () => void | Promise<void>; disabled?: boolean; className?: string
}

/** Exige uma escolha explícita e acessível pelo teclado antes de executar ações destrutivas. */
export default function ConfirmAction({ label, title, description, confirmLabel, onConfirm, disabled, className = 'danger' }: Props) {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const cancel = useRef<HTMLButtonElement>(null)
  const pending = useRef(false)
  const mounted = useRef(true)
  const id = useId()

  useEffect(() => { mounted.current = true; return () => { mounted.current = false } }, [])

  useEffect(() => {
    if (open && dialog.current && !dialog.current.open) { dialog.current.showModal(); cancel.current?.focus() }
  }, [open])

  /** Fecha a confirmação quando não há operação pendente e devolve o foco ao botão de origem. */
  function close() {
    if (pending.current) return
    dialog.current?.close(); setOpen(false); trigger.current?.focus()
  }

  /** Executa a ação uma única vez por tentativa e mantém o diálogo aberto em caso de falha. */
  async function confirm() {
    if (pending.current || disabled) return
    pending.current = true; setBusy(true); setError('')
    try {
      await onConfirm()
      if (mounted.current) { dialog.current?.close(); setOpen(false); trigger.current?.focus() }
    } catch (err) {
      if (mounted.current) setError(err instanceof Error ? err.message : 'Não foi possível concluir. Tente novamente.')
    } finally {
      pending.current = false
      if (mounted.current) setBusy(false)
    }
  }

  return <>
    <Button ref={trigger} type="button" className={className} disabled={disabled} aria-haspopup="dialog" onClick={() => { setError(''); setOpen(true) }}>{label}</Button>
    {open && createPortal(<dialog ref={dialog} className="confirmDialog" aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`}
      onCancel={event => { event.preventDefault(); close() }} onClose={() => setOpen(false)}>
      <h2 id={`${id}-title`}>{title}</h2><p id={`${id}-description`}>{description}</p>
      {error && <p className="error" role="alert">{error}</p>}
      <Actions><Button ref={cancel} type="button" variant="secondary" disabled={busy} onClick={close}>Cancelar</Button><Button type="button" variant="danger" disabled={busy || disabled} onClick={() => void confirm()}>{busy ? 'Aguarde…' : confirmLabel}</Button></Actions>
    </dialog>, document.body)}
  </>
}
