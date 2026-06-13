'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Check, Send } from 'lucide-react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'

const contactInfo = [
  {
    icon: MapPin,
    label: 'Address',
    value: '42 Wellness Lane, New York, NY 10001',
    href: 'https://maps.google.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+1 (212) 555-0100',
    href: 'tel:+12125550100',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@purajuices.com',
    href: 'mailto:hello@purajuices.com',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon–Fri 7am–7pm / Sat–Sun 8am–5pm',
    href: null,
  },
]

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

export default function ContactPage() {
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
    if (!form.name) newErrors.name = 'Required'
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Valid email required'
    if (!form.message) newErrors.message = 'Required'
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }
    setStatus('loading')
    await new Promise((r) => setTimeout(r, 1500))
    setStatus('success')
  }

  return (
    <div>
      {/* Hero */}
      <div className="py-16 bg-zinc-950 text-white">
        <div className="container-main">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-zinc-500 mb-3">— Get In Touch</p>
          <h1 className="heading-lg">Contact Us</h1>
          <p className="text-zinc-400 mt-4 max-w-lg">
            Have a question about our products, an order, or just want to say hello? We&apos;d love to hear from you.
          </p>
        </div>
      </div>

      <div className="container-main py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="heading-md mb-6">Get in Touch</h2>
              <div className="space-y-6">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex gap-4">
                    <div className="size-10 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center flex-shrink-0">
                      <Icon className="size-4 text-zinc-500" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-0.5">
                        {label}
                      </div>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-sm hover:underline underline-offset-2 transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map embed placeholder */}
            <div className="aspect-video bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center border border-zinc-200 dark:border-zinc-800">
              <div className="text-center text-zinc-400">
                <MapPin className="size-8 mx-auto mb-2 opacity-40" />
                <p className="text-sm">Interactive map would appear here</p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs underline mt-1 block hover:text-black dark:hover:text-white"
                >
                  View on Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="size-16 bg-black dark:bg-white rounded-full flex items-center justify-center mb-6">
                  <Check className="size-8 text-white dark:text-black" />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-3">Message Sent!</h3>
                <p className="text-zinc-500 dark:text-zinc-400">
                  Thanks for reaching out. We&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h2 className="heading-md mb-6">Send a Message</h2>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Your Name"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    error={errors.name}
                    autoComplete="name"
                    required
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    error={errors.email}
                    autoComplete="email"
                    required
                  />
                </div>
                <Input
                  label="Subject"
                  value={form.subject}
                  onChange={(e) => update('subject', e.target.value)}
                  placeholder="How can we help?"
                />
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    rows={6}
                    placeholder="Tell us what's on your mind..."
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
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
