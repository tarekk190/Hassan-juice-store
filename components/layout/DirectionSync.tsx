'use client'

import { useEffect } from 'react'
import { useLocale } from 'next-intl'

/**
 * Keeps <html dir> and <html lang> in sync after client-side locale navigation.
 * The root layout (app/layout.tsx) sets these correctly on the server render,
 * but the root layout is never re-rendered during client navigation — only the
 * [locale] layout re-renders. This component lives inside the [locale] layout
 * and patches the attributes on the document element instantly when the locale
 * changes, with no page reload required.
 */
export default function DirectionSync() {
  const locale = useLocale()

  useEffect(() => {
    const dir = locale === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.dir = dir
    document.documentElement.lang = locale
  }, [locale])

  return null
}
