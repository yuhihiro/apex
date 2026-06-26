import * as React from 'react'
import * as TabsPrimitive from '@radix-ui/react-tabs'
import { cn } from '@/lib/utils'

function Tabs({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root className={cn('w-full', className)} {...props} />
}

function TabsList({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      className={cn(
        'liquid-glass inline-flex h-auto flex-wrap items-center gap-2 rounded-full p-2 text-white/70',
        className,
      )}
      {...props}
    />
  )
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        'inline-flex items-center justify-center rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-white/62 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,214,10,0.3)] data-[state=active]:bg-[rgba(255,214,10,0.12)] data-[state=active]:text-[var(--color-accent-soft)] data-[state=active]:shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]',
        className,
      )}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      className={cn('mt-6 focus-visible:outline-none', className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
