import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type BadgeVariant = 'neutral' | 'accent' | 'demo' | 'real'

interface BadgeProps {
  variant?: BadgeVariant
  children: ReactNode
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'border-line-strong bg-white/5 text-ice-300',
  accent: 'border-electric-500/30 bg-electric-500/10 text-electric-300',
  demo: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  real: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
}

const dotClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-ice-400',
  accent: 'bg-electric-400',
  demo: 'bg-amber-300',
  real: 'bg-emerald-300',
}

export function Badge({ variant = 'neutral', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]',
        variantClasses[variant],
        className,
      )}
    >
      <span aria-hidden="true" className={cn('h-1.5 w-1.5 rounded-full', dotClasses[variant])} />
      {children}
    </span>
  )
}
