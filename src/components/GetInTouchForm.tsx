import { useEffect, useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'

type GetInTouchFormProps = { onClose: () => void }

export default function GetInTouchForm({ onClose }: GetInTouchFormProps) {
  const { t } = useTranslation()
  const [errors, setErrors] = useState({ email: false, phone: false })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const phonePattern = /^(?:\+84|0)(?:[\s.-]?\d){9}$/

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onEscape)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onEscape); document.body.style.overflow = previousOverflow }
  }, [onClose])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const nextErrors = { email: !emailPattern.test(email), phone: !phonePattern.test(phone) }
    setErrors(nextErrors)
    if (!name || !message || nextErrors.email || nextErrors.phone) return

    setStatus('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, message }),
      })
      if (!response.ok) throw new Error('Send failed')
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const inputClass = 'w-full rounded-full border border-gray-400 bg-white px-6 py-5 text-lg text-text-primary outline-none transition-colors placeholder:text-gray-400 focus:border-secondary focus:ring-2 focus:ring-secondary/15'

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3 sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <div role="dialog" aria-modal="true" aria-labelledby="contact-form-title" className="relative max-h-[calc(100svh-1.5rem)] w-full max-w-6xl overflow-y-auto bg-white px-6 pt-20 pb-12 shadow-2xl sm:px-12 lg:px-16 lg:pt-24 lg:pb-16">
        <button type="button" onClick={onClose} aria-label={t('form.close')} className="absolute top-6 right-6 cursor-pointer text-4xl leading-none text-text-primary transition-colors hover:text-primary sm:top-9 sm:right-10">×</button>
        <h2 id="contact-form-title" className="mb-12 text-[clamp(3rem,7vw,6rem)] leading-none font-semibold tracking-[-0.04em] text-text-primary">{t('form.title')}</h2>
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="relative">
              <input name="name" type="text" required autoComplete="name" aria-label={t('form.name')} placeholder={t('form.name')} className={`${inputClass} pr-12`} />
              <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-6 -translate-y-1/2 text-xl font-bold text-red-600">*</span>
            </div>
            <div className="relative">
              <input name="email" type="email" required autoComplete="email" aria-label={t('form.email')} aria-invalid={errors.email} aria-describedby={errors.email ? 'email-error' : undefined} placeholder={t('form.email')} onBlur={(event) => setErrors((current) => ({ ...current, email: !!event.target.value && !emailPattern.test(event.target.value.trim()) }))} onChange={(event) => { if (errors.email) setErrors((current) => ({ ...current, email: !emailPattern.test(event.target.value.trim()) })) }} className={`${inputClass} pr-12 ${errors.email ? '!border-red-600 !ring-red-100' : ''}`} />
              <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-6 -translate-y-1/2 text-xl font-bold text-red-600">*</span>
              {errors.email && <p id="email-error" className="absolute top-full left-5 mt-1 text-xs leading-none text-red-600">{t('form.invalidEmail')}</p>}
            </div>
            <div className="relative">
              <input name="phone" type="tel" required autoComplete="tel" aria-label={t('form.phone')} aria-invalid={errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} placeholder={t('form.phone')} onBlur={(event) => setErrors((current) => ({ ...current, phone: !!event.target.value && !phonePattern.test(event.target.value.trim()) }))} onChange={(event) => { if (errors.phone) setErrors((current) => ({ ...current, phone: !phonePattern.test(event.target.value.trim()) })) }} className={`${inputClass} pr-12 ${errors.phone ? '!border-red-600 !ring-red-100' : ''}`} />
              <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-6 -translate-y-1/2 text-xl font-bold text-red-600">*</span>
              {errors.phone && <p id="phone-error" className="absolute top-full left-5 mt-1 text-xs leading-none text-red-600">{t('form.invalidPhone')}</p>}
            </div>
          </div>
          <div className="relative">
          <textarea name="message" required rows={5} aria-label={t('form.message')} placeholder={t('form.message')} className="w-full resize-none rounded-[36px] border border-gray-400 bg-white px-6 py-6 pr-12 text-lg text-text-primary outline-none transition-colors placeholder:text-gray-400 focus:border-secondary focus:ring-2 focus:ring-secondary/15" />
          <span aria-hidden="true" className="pointer-events-none absolute top-6 right-6 text-xl font-bold text-red-600">*</span>
          </div>
          <div className="flex items-center justify-end gap-5">
            {status === 'success' && <p role="status" className="text-sm text-green-700">{t('form.success')}</p>}
            {status === 'error' && <p role="alert" className="text-sm text-red-600">{t('form.sendError')}</p>}
            <button type="submit" disabled={status === 'sending'} className="min-w-36 cursor-pointer rounded-full bg-secondary px-9 py-4 text-lg font-semibold text-white transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary">{status === 'sending' ? t('form.sending') : t('form.send')}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
