import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-2 rounded-full border px-3 py-2 text-[11px] uppercase tracking-[0.22em] transition-colors',
  {
    variants: {
      variant: {
        default: 'border-[rgba(255,214,10,0.18)] bg-white/8 text-[var(--color-accent-soft)]',
        muted: 'border-white/12 bg-white/8 text-white/72',
        glow: 'border-[rgba(255,214,10,0.2)] bg-[rgba(255,214,10,0.12)] text-[var(--color-accent-soft)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}
