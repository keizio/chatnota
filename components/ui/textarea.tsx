import * as React from 'react'

import { cn } from '@/lib/utils'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30 aria-invalid:ring-destructive/20 bg-muted/50 flex field-sizing-content min-h-16 w-full rounded-lg px-3 py-2 text-sm transition-colors outline-none disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }
