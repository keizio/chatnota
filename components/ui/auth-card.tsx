import * as React from 'react'

import { cn } from '@/lib/utils'

function AuthCard({ className, children, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="auth-card"
      className={cn(
        'min-h-screen flex',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function AuthBranding({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="auth-branding"
      className={cn(
        'hidden lg:flex lg:w-1/2 bg-[#0f0f0f] flex-col justify-between p-12',
        className,
      )}
      {...props}
    >
      {props.children}
    </div>
  )
}

function AuthFormContainer({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="auth-form-container"
      className={cn(
        'w-full lg:w-1/2 flex items-center justify-center p-8 bg-[#fafafa]',
        className,
      )}
      {...props}
    >
      {props.children}
    </div>
  )
}

function AuthForm({ className, ...props }: React.ComponentProps<'form'>) {
  return (
    <form
      data-slot="auth-form"
      className={cn(
        'w-full max-w-md space-y-5',
        className,
      )}
      {...props}
    >
      {props.children}
    </form>
  )
}

export {
  AuthCard,
  AuthBranding,
  AuthFormContainer,
  AuthForm,
}