export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center" aria-label="Loading">
      <div className="flex flex-col items-center gap-4">
        <div className="size-8 border-2 border-black dark:border-white border-t-transparent rounded-full animate-spin" />
        <span className="text-xs text-zinc-400 uppercase tracking-widest">Loading</span>
      </div>
    </div>
  )
}
