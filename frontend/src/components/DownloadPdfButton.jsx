import { useState } from 'react'
import { Download, Loader2 } from 'lucide-react'
import { exportElementToPdf } from '../utils/pdf'

export default function DownloadPdfButton({ fileName = 'otchet.pdf' }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleClick() {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      )
      await exportElementToPdf(document.body, fileName)
    } catch {
      setError('Не удалось сохранить PDF')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-col items-start gap-1 sm:items-end">
      <button
        type="button"
        onClick={handleClick}
        disabled={busy}
        className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-semibold text-dark transition-colors hover:border-brand/40 hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Download className="h-4 w-4" aria-hidden="true" />
        )}
        {busy ? 'Готовим PDF…' : 'Скачать PDF'}
      </button>
      {error && <span className="text-xs font-medium text-red-600">{error}</span>}
    </div>
  )
}
