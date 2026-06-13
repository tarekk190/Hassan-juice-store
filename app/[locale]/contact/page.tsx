'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Check, Send } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

export default function ContactPage() {
  const t = useTranslations('contact')
  const [form, setForm] = useState<FormData>({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')

  const update = (field: keyof FormData, val: string) => {
    setForm((f) => ({ ...f, [field]: val }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: Partial<FormData> = {}
    if (!form.name) newErrors.name = t('form.required')
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) newErrors.email = t('form.validEmail')
    if (!form.message) newErrors.message = t('form.required')
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }
    setStatus('loading')
    await new Promise((r) => setTimeout(r, 1500))
    setStatus('success')
  }

  const contactInfo = [
    { icon: MapPin, label: t('info.address'), value: '42 Wellness Lane, New York, NY 10001', href: 'https://maps.google.com' },
    { icon: Phone, label: t('info.phone'), value: '+1 (212) 555-0100', href: 'tel:+12125550100' },
    { icon: Mail, label: t('info.email'), value: 'hello@hassanfreshjuice.com', href: 'mailto:hello@hassanfreshjuice.com' },
    { icon: Clock, label: t('info.hours'), value: 'Mon–Fri 7am–7pm / Sat–Sun 8am–5pm', href: null },
  ]

  return (
    <div>
      {/* Hero */}
      <div className="py-16 text-white" style={{ backgroundColor: '#0D1F0E' }}>
        <div className="container-main">
          <p className="label-tag text-white/50 mb-3">— {t('hero.eyebrow')}</p>
          <h1 className="heading-lg text-white">{t('hero.heading')}</h1>
          <p className="text-white/60 mt-4 max-w-lg">{t('hero.description')}</p>
        </div>
      </div>

      <div className="container-main py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="heading-md mb-6">{t('info.heading')}</h2>
              <div className="space-y-6">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex gap-4">
                    <div className="size-10 bg-accent-muted border border-line rounded-[10px] flex items-center justify-center flex-shrink-0">
                      <Icon className="size-4 text-brand" />
                    </div>
                    <div>
                      <div className="label-tag mb-0.5">{label}</div>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-sm text-ink hover:text-brand transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm text-ink">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map embed placeholder */}
            <div className="aspect-video bg-card-alt rounded-card flex items-center justify-center border border-line">
              <div className="text-center text-muted">
                <MapPin className="size-8 mx-auto mb-2 opacity-40" />
                <p className="text-sm">{t('map.placeholder')}</p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-brand underline underline-offset-2 mt-1 block hover:text-accent"
                >
                  {t('map.viewOnMaps')}
                </a>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="size-16 bg-accent rounded-pill flex items-center justify-center mb-6">
                  <Check className="size-8 text-ink" />
                </div>
                <h3 className="font-display text-2xl font-bold text-ink mb-3">{t('success.heading')}</h3>
                <p className="text-muted">{t('success.description')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h2 className="heading-md mb-6">{t('form.heading')}</h2>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label={t('form.name')}
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    error={errors.name}
                    autoComplete="name"
                    required
                  />
                  <Input
                    label={t('form.email')}
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    error={errors.email}
                    autoComplete="email"
                    required
                  />
                </div>
                <Input
                  label={t('form.subject')}
                  value={form.subject}
                  onChange={(e) => update('subject', e.target.value)}
                  placeholder={t('form.subjectPlaceholder')}
                />
                <div className="flex flex-col gap-1.5">
                  <label className="field-label">
                    {t('form.message')} <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    rows={6}
                    placeholder={t('form.messagePlaceholder')}
                    className={`input-base resize-none ${errors.message ? 'border-red-500' : ''}`}
                    required
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-500">{errors.message}</p>
                  )}
                </div>
                <Button type="submit" size="lg" loading={status === 'loading'} className="w-full">
                  <Send className="size-4" />
                  {t('form.send')}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
