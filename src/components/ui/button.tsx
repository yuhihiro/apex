import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm uppercase tracking-[0.2em] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,214,10,0.3)] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'border border-[rgba(255,218,45,0.34)] bg-[linear-gradient(135deg,var(--color-accent),var(--color-accent-soft))] text-black shadow-[0_18px_50px_rgba(244,196,0,0.22)] hover:-translate-y-0.5',
        secondary:
          'border border-white/10 bg-white/5 text-white/84 hover:-translate-y-0.5 hover:border-[rgba(255,214,10,0.14)] hover:bg-white/10',
        ghost:
          'border border-[rgba(255,214,10,0.12)] bg-transparent text-[var(--color-accent-soft)] hover:bg-[rgba(255,214,10,0.08)]',
      },
      size: {
        default: 'px-6 py-3',
        sm: 'px-4 py-2.5 text-[11px]',
        lg: 'px-7 py-3.5',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'

    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
  },
)

Button.displayName = 'Button'

export { Button }
