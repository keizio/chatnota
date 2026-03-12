import * as React from 'react'

import { cn } from '@/lib/utils'
import Logo from '@/components/icons/Logo'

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
        'hidden lg:flex lg:w-1/2 bg-blue-gradient flex-col justify-between p-12',
        className,
      )}
      {...props}
    >
      {props.children}
    </div>
  )
}

function AuthBrandingContent() {
  return (
    <div>
      <Logo width={240} height={120} color="#FFFFFF" bgColor="transparent" />
      <p className="text-white/80 text-lg max-w-md mt-6">
        Platform social commerce berbasis AI yang membantu Anda
        mengidentifikasi lead dan mengelola invoice dengan mudah.
      </p>
    </div>

  )
}

function AuthBrandingFeatures() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 text-white/80">
        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <span>Deteksi lead cerdas</span>
      </div>
      <div className="flex items-center gap-3 text-white/80">
        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <span>Generasi invoice otomatis</span>
      </div>
      <div className="flex items-center gap-3 text-white/80">
        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <span>Analytics real-time</span>
      </div>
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
  AuthBrandingContent,
  AuthBrandingFeatures,
  AuthFormContainer,
  AuthForm,
}