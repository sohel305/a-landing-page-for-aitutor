import * as React from 'react'
import { cn } from '@/lib/utils'

interface SectionLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  dotPulse?: boolean
}

const SectionLabel = React.forwardRef<HTMLDivElement, SectionLabelProps>(
  ({ className, dotPulse = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'inline-flex items-center gap-3 rounded-full border border-accent/30 bg-accent/5 px-5 py-2',
          className
        )}
        {...props}
      >
        <span
          className={cn(
            'h-2 w-2 rounded-full bg-accent',
            dotPulse && 'animate-pulse-dot'
          )}
        />
        <span className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
          {children}
        </span>
      </div>
    )
  }
)
SectionLabel.displayName = 'SectionLabel'

export { SectionLabel }

