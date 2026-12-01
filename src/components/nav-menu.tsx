'use client'

import type { ReactNode } from 'react'

import { ChevronDownIcon } from '@/components/icons'
import { cn } from '@/lib/utils'

interface NavMenuProps {
  label: ReactNode
  summaryClassName?: string
  panelClassName?: string
  className?: string
  children: ReactNode
}

export const NavMenu = ({ label, summaryClassName, panelClassName, className, children }: NavMenuProps) => (
  <details
    className={cn('group relative', className)}
    onClick={({ target, currentTarget }) => {
      if ((target as HTMLElement).closest('a')) currentTarget.open = false
    }}
    onKeyDown={({ key, currentTarget }) => {
      if (key !== 'Escape' || !currentTarget.open) return
      currentTarget.open = false
      currentTarget.querySelector('summary')?.focus()
    }}
  >
    <summary
      className={cn(
        'flex cursor-pointer list-none items-center gap-1.5 [&::-webkit-details-marker]:hidden',
        summaryClassName,
      )}
    >
      {label}
      <ChevronDownIcon className="size-4 transition-transform group-open:rotate-180" />
    </summary>
    <div className={cn('absolute top-full z-50 mt-2 rounded-lg border bg-popover p-1 text-sm font-medium text-popover-foreground shadow-md', panelClassName)}>
      {children}
    </div>
  </details>
)
