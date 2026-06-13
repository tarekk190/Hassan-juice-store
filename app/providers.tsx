'use client'

import { ThemeProvider } from '@/lib/theme-context'
import { CartProvider } from '@/lib/cart-context'
import { ScheduleProvider } from '@/lib/schedule-context'
import { AuthProvider } from '@/lib/auth-context'
import { Toaster } from 'react-hot-toast'

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
    <ThemeProvider>
      <CartProvider>
        <ScheduleProvider>
          {children}
          <Toaster
            position="bottom-right"
            gutter={8}
            toastOptions={{
              duration: 3000,
              style: {
                fontFamily: 'var(--font-inter)',
                fontSize: '14px',
                borderRadius: '2px',
              },
            }}
          />
        </ScheduleProvider>
      </CartProvider>
    </ThemeProvider>
    </AuthProvider>
  )
}
