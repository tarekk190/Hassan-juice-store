import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

const STATUS_ORDER = ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered'] as const
type OrderStatus = (typeof STATUS_ORDER)[number]

interface Step { key: string; label: string; description: string }

interface StatusStepperProps { currentStatus: string; steps: Step[] }

export default function StatusStepper({ currentStatus, steps }: StatusStepperProps) {
  const currentIndex = STATUS_ORDER.indexOf(currentStatus as OrderStatus)

  return (
    <div>
      {/* Horizontal (md+) */}
      <div className="hidden md:flex items-start">
        {steps.map((step, i) => {
          const isCompleted = i < currentIndex
          const isActive    = i === currentIndex
          return (
            <div key={step.key} className="flex items-start flex-1 last:flex-none">
              <div className="flex flex-col items-center flex-shrink-0 w-20">
                <div
                  className={cn(
                    'size-10 rounded-pill border-2 flex items-center justify-center',
                    isCompleted
                      ? 'border-brand bg-brand'
                      : isActive
                        ? 'border-accent bg-accent-muted'
                        : 'border-line bg-card'
                  )}
                >
                  {isCompleted ? (
                    <Check className="size-5 text-white dark:text-ink" />
                  ) : isActive ? (
                    <div className="size-3 rounded-full bg-accent animate-pulse" />
                  ) : (
                    <span className="text-xs font-bold text-subtle">{i + 1}</span>
                  )}
                </div>
                <p
                  className={cn(
                    'mt-2 text-[11px] font-medium text-center leading-tight',
                    isCompleted || isActive ? 'text-ink' : 'text-subtle'
                  )}
                >
                  {step.label}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={cn(
                    'flex-1 h-0.5 mt-5',
                    isCompleted ? 'bg-brand' : 'bg-line'
                  )}
                />
              )}
            </div>
          )
        })}
      </div>

      {currentIndex >= 0 && steps[currentIndex] && (
        <p className="hidden md:block mt-4 text-center text-sm text-muted">
          {steps[currentIndex].description}
        </p>
      )}

      {/* Vertical (mobile) */}
      <div className="flex flex-col md:hidden">
        {steps.map((step, i) => {
          const isCompleted = i < currentIndex
          const isActive    = i === currentIndex
          return (
            <div key={step.key} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    'size-8 rounded-pill border-2 flex items-center justify-center flex-shrink-0',
                    isCompleted
                      ? 'border-brand bg-brand'
                      : isActive
                        ? 'border-accent bg-accent-muted'
                        : 'border-line bg-card'
                  )}
                >
                  {isCompleted ? (
                    <Check className="size-4 text-white dark:text-ink" />
                  ) : isActive ? (
                    <div className="size-2.5 rounded-full bg-accent animate-pulse" />
                  ) : null}
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={cn(
                      'w-0.5 flex-1 my-1 min-h-8',
                      isCompleted ? 'bg-brand' : 'bg-line'
                    )}
                  />
                )}
              </div>
              <div className="pb-5 pt-1">
                <p
                  className={cn(
                    'text-sm font-semibold',
                    isCompleted || isActive ? 'text-ink' : 'text-subtle'
                  )}
                >
                  {step.label}
                </p>
                {isActive && (
                  <p className="text-xs text-muted mt-0.5">{step.description}</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
