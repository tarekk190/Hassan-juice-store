import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="text-center px-4">
        <div
          className="font-serif text-[20vw] font-bold leading-none text-zinc-100 dark:text-zinc-900 select-none mb-8"
          aria-hidden="true"
        >
          404
        </div>
        <h1 className="heading-md mb-4 -mt-8">Page Not Found</h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8 max-w-sm mx-auto">
          Looks like this page got lost in the press. Let&apos;s get you back to something delicious.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary">
            Go Home
          </Link>
          <Link href="/products" className="btn-secondary">
            Browse Products
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
