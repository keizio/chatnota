import * as React from 'react'

import { cn } from '@/lib/utils'

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground bg-muted/50 h-10 w-full min-w-0 rounded-lg px-3 py-2 text-sm transition-colors outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
        'focus:bg-background focus:ring-2 focus:ring-primary/30',
        'aria-invalid:ring-destructive/20 aria-invalid:bg-destructive/5',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
