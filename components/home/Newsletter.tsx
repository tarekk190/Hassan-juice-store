'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { useTranslations } from 'next-intl'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'

export default function Newsletter() {
  const t = useTranslations('newsletter')
  const [email,  setEmail]  = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setStatus('loading')
    await new Promise((r) => setTimeout(r, 1000))
    setStatus('success')
  }

  return (
    <section
      className="py-24 text-white relative overflow-hidden"
      style={{ backgroundColor: '#0D1F0E' }}
      aria-labelledby="newsletter-heading"
    >
      {/* Decorative glow blob */}
      <motion.div
        className="absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 -z-0 pointer-events-none rounded-full blur-3xl"
        animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />

      <div className="container-main relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <AnimateOnScroll direction="up">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-accent mb-4">
              — {t('eyebrow')}
            </p>
            <h2 id="newsletter-heading" className="heading-lg text-white mb-4">
              {t('heading')}<br />
              <span className="text-white/60">{t('headingItalic')}</span>
            </h2>
            <p className="text-white/50 text-base mb-8 leading-relaxed">
              {t('description')}
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll direction="up" delay={0.15}>
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center gap-3 py-4"
              >
                <div className="size-9 bg-accent rounded-pill flex items-center justify-center flex-shrink-0">
                  <Check className="size-5 text-ink" />
                </div>
                <div className="text-start">
                  <p className="font-semibold text-white">{t('successTitle')}</p>
                  <p className="text-sm text-white/50">{t('successText')}</p>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3" noValidate>
                <label htmlFor="newsletter-email" className="sr-only">{t('emailLabel')}</label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('placeholder')}
                  required
                  disabled={status === 'loading'}
                  className="flex-1 bg-white/8 border border-white/15 rounded-[10px] px-5 py-3.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-accent/60 transition-colors disabled:opacity-60"
                  aria-label={t('emailLabel')}
                />
                <motion.button
                  type="submit"
                  disabled={status === 'loading' || !email.trim()}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 bg-accent text-ink px-8 py-3.5 text-sm font-semibold rounded-[10px] transition-all duration-200 hover:bg-accent/90 disabled:opacity-60 disabled:cursor-not-allowed group"
                >
                  {status === 'loading' ? (
                    <span className="size-4 border-2 border-ink border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      {t('subscribe')}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </AnimateOnScroll>

          <motion.p
            className="mt-4 text-xs text-white/30"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {t('privacy')}
          </motion.p>
        </div>
      </div>
    </section>
  )
}
