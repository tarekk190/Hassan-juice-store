'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'

export default function Newsletter() {
  const [email, setEmail] = useState('')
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
      className="py-24 bg-black text-white relative overflow-hidden"
      aria-labelledby="newsletter-heading"
    >
      {/* Decorative animated blob */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.02] -z-0 pointer-events-none"
        animate={{ borderRadius: ['60% 40% 30% 70% / 60% 30% 70% 40%', '40% 60% 70% 30% / 40% 70% 30% 60%', '60% 40% 30% 70% / 60% 30% 70% 40%'] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />

      <div className="container-main relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <AnimateOnScroll direction="up">
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-zinc-500 mb-4">
              — Stay Nourished
            </p>
            <h2 id="newsletter-heading" className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Join the Hassan<br />
              <span className="italic font-serif text-white/70">Community</span>
            </h2>
            <p className="text-zinc-400 text-base mb-8 leading-relaxed">
              Subscribe for exclusive offers, new product launches, seasonal recipes, and wellness
              tips delivered straight to your inbox. First order? Enjoy 15% off.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll direction="up" delay={0.15}>
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center gap-3 py-4"
              >
                <div className="size-8 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="size-5 text-black" />
                </div>
                <div className="text-left">
                  <p className="font-semibold">You&apos;re in!</p>
                  <p className="text-sm text-zinc-400">Check your inbox for your welcome discount code.</p>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3" noValidate>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  disabled={status === 'loading'}
                  className="flex-1 bg-transparent border border-zinc-700 px-5 py-3.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-white transition-colors disabled:opacity-60"
                  aria-label="Email address for newsletter"
                />
                <motion.button
                  type="submit"
                  disabled={status === 'loading' || !email.trim()}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-3.5 text-sm font-semibold tracking-wider uppercase transition-all duration-200 hover:bg-zinc-100 disabled:opacity-60 disabled:cursor-not-allowed group"
                >
                  {status === 'loading' ? (
                    <span className="size-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      Subscribe
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </AnimateOnScroll>

          <motion.p
            className="mt-4 text-xs text-zinc-600"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            By subscribing you agree to our Privacy Policy. Unsubscribe anytime.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
