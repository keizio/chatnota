# AGENTS.md - Development Guide for Agentic Coding

This document provides guidelines for agentic coding agents operating in this repository.

## Project Overview

- **Project Name**: Bright Flow - AI-powered social commerce platform
- **Framework**: Next.js 16.x with React 19
- **Language**: TypeScript (strict mode enabled)
- **Styling**: Tailwind CSS v4 with shadcn/ui components
- **UI Components**: Radix UI primitives via shadcn/ui
- **Icons**: Lucide React

## Build & Development Commands

```bash
# Development
npm run dev              # Start Next.js dev server on port 3000

# Production
npm run build            # Build for production
npm run start            # Start production server

# Linting
npm run lint             # Run ESLint on entire project
```

## Project Structure

```
/app                     # Next.js App Router pages
  /user                  # Authenticated user pages (dashboard, etc.)
  /login, /register      # Authentication pages
/components             # React components
  /ui                   # shadcn/ui primitive components
  /icons                # Custom icon components
/hooks                  # Custom React hooks
/lib                    # Utilities and helpers
/public                 # Static assets
/styles                 # Global CSS
```

## Path Aliases

The project uses these path aliases (configured in `tsconfig.json`):

| Alias   | Path       |
|---------|------------|
| `@/*`   | `./`       |
| `@/components` | `components/` |
| `@/lib` | `lib/` |
| `@/hooks` | `hooks/` |
| `@/components/ui` | `components/ui/` |

## Code Style Guidelines

### Imports

```typescript
// Internal imports - use path aliases
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import Logo from '@/components/icons/Logo'
import { cn } from '@/lib/utils'

// React imports
import * as React from 'react'

// Radix UI imports (for primitives)
import { Slot } from '@radix-ui/react-slot'
```

### TypeScript

- Strict mode is enabled in `tsconfig.json`
- Always use explicit types for function parameters and return types
- Use `interface` for object shapes, `type` for unions/intersections

```typescript
// Good
export default function LandingPage(): React.JSX.Element {
  return <div>...</div>
}

// With props
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost'
}
```

### Component Patterns

**Client Components**: Add `'use client'` at the top for client-side interactivity:

```typescript
'use client'

import { useState } from 'react'
```

**Server Components**: Default in App Router, no directive needed.

**UI Components (shadcn/ui style)**:

```typescript
import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "inline-flex items-center justify-center...",
  {
    variants: {
      variant: { default: '...', outline: '...' },
      size: { default: '...', sm: '...', lg: '...' }
    },
    defaultVariants: { variant: 'default', size: 'default' }
  }
)

export function Button({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<'button'> & VariantProps<typeof buttonVariants>) {
  return (
    <button className={cn(buttonVariants({ variant, size, className }))} {...props} />
  )
}
```

### CSS & Styling

- Use Tailwind CSS utility classes
- Use `cn()` utility from `@/lib/utils` for conditional classes
- Define CSS variables in `styles/globals.css` using Tailwind v4 syntax
- Custom brand colors: `#0C2340` (dark blue), `#00E6B8` (teal accent)

```typescript
// Good - using cn utility
className={cn(
  "base-styles",
  variant === 'primary' && "primary-styles",
  className
)}
```

### Naming Conventions

- **Components**: PascalCase (e.g., `Sidebar.tsx`, `InvoiceList.tsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `use-mobile.ts`, `use-toast.ts`)
- **Utilities**: camelCase (e.g., `utils.ts`)
- **Files**: kebab-case for non-component files
- **Classes**: Tailwind utility classes (kebab-case)

### Error Handling

- Use proper TypeScript types for error boundaries
- Wrap async operations in try/catch where appropriate
- Use error boundaries for component-level error handling

### Form Handling

- Use `react-hook-form` with `zod` for validation
- Follow shadcn/ui form patterns with `Form` component

## Testing

Currently **no tests exist** in this project. If adding tests:

- Place test files alongside components with `.test.tsx` or `.spec.tsx` extension
- Use Vitest or Jest as test runner (not currently configured)
- Run individual tests: `npm test -- --testPathPattern="component-name"`

## Adding New Components

When adding shadcn/ui components:

1. Use the shadcn/ui CLI or manually create component following existing patterns
2. Place in `components/ui/` directory
3. Export from component file
4. Import using `@/components/ui/component-name`

## Common Dependencies

| Package | Purpose |
|---------|---------|
| `next` | React framework |
| `@radix-ui/*` | UI primitives |
| `tailwindcss` | Styling |
| `lucide-react` | Icons |
| `recharts` | Charts |
| `react-hook-form` | Forms |
| `zod` | Validation |
| `date-fns` | Date utilities |
| `clsx`, `tailwind-merge` | Class manipulation |

## Lint & Type Check

Before committing or submitting code, run:

```bash
npm run lint    # Check for ESLint errors
```

No separate typecheck command is configured - TypeScript errors will show in build.

## Authentication

The app uses cookie-based JWT authentication with the `AuthProvider` context.

### Auth Context

```typescript
import { useAuth } from '@/hooks/useAuth'

// In a component
const { user, isAuthenticated, isLoading, login, register, logout } = useAuth()
```

### Session Management

- JWT tokens are stored in HTTP-only cookies via `lib/cookies.ts`
- Token expiry is automatically tracked
- Use `useAuth` hook for authentication state
- Protected routes are handled in `app/user/layout.tsx`

### Auth Flow

1. User submits credentials via login/register pages
2. AuthContext calls API and stores tokens in cookies
3. Protected routes check `isAuthenticated` state
4. API requests automatically include JWT from cookies
5. Logout clears cookies and redirects to login

## Backend Integration

This project integrates with a backend API for authentication, invoices, leads, settings, and analytics.

### API Base URL

```
https://chatnota-api.solutip.com
```

The API URL can be overridden via environment variable:
```bash
NEXT_PUBLIC_API_URL=https://your-api-url.com
```

### API Client

Use the API client in `lib/api.ts` for all backend requests:

```typescript
import { api } from '@/lib/api'
```

#### Authentication

```typescript
// Register
const { accessToken, refreshToken } = await api.auth.register({
  email: 'user@example.com',
  password: 'password123',
  firstName: 'John',
  lastName: 'Doe'
})

// Login
const { accessToken, refreshToken } = await api.auth.login({
  email: 'user@example.com',
  password: 'password123'
})

// Get current user profile
const profile = await api.auth.getProfile()
```

#### Invoices

```typescript
// Get all invoices
const invoices = await api.invoices.getAll()

// Get invoice by ID
const invoice = await api.invoices.getById('invoice-id')

// Create invoice
const newInvoice = await api.invoices.create({
  clientEmail: 'client@example.com',
  clientName: 'PT Maju Jaya',
  items: [{ description: 'Service', quantity: 1, unitPrice: 100000 }]
})

// Update invoice
await api.invoices.update('invoice-id', { status: 'paid' })

// Delete invoice
await api.invoices.delete('invoice-id')

// Send invoice to client
await api.invoices.send('invoice-id')

// Mark as paid
await api.invoices.markPaid('invoice-id')
```

#### Leads

```typescript
// Get all leads
const leads = await api.leads.getAll()

// Get lead stats
const stats = await api.leads.getStats()

// Get lead by ID
const lead = await api.leads.getById('lead-id')

// Update lead
await api.leads.update('lead-id', { status: 'contacted' })

// Update lead status
await api.leads.updateStatus('lead-id', 'qualified')

// Create interaction
await api.leads.createInteraction('lead-id', {
  type: 'reply',
  content: 'Thank you for your interest!'
})

// Convert lead to invoice
await api.leads.convertToInvoice('lead-id', {
  clientName: 'PT Maju Jaya',
  clientEmail: 'client@example.com'
})
```

#### Settings

```typescript
// Get all settings
const settings = await api.settings.get()

// Update settings
await api.settings.update({
  business: { name: 'My Business' },
  invoice: { prefix: 'INV', defaultTaxRate: 10 }
})

// Update business info
await api.settings.updateBusiness({ name: 'My Business', email: 'hello@business.com' })

// Update invoice settings
await api.settings.updateInvoiceSettings({ prefix: 'INV', defaultDueDays: 30 })

// Update AI settings
await api.settings.updateAiSettings({ autoReply: true, confidenceThreshold: 0.7 })

// Update notifications
await api.settings.updateNotifications({ newLead: true, invoicePaid: true })

// Update banking info
await api.settings.updateBanking({ bankName: 'Bank Central Asia', accountNumber: '1234567890' })
```

#### Analytics

```typescript
// Get dashboard data
const dashboard = await api.analytics.getDashboard()

// Get revenue analytics (period: 7d, 30d, 90d, 1y)
const revenue = await api.analytics.getRevenue('30d')

// Get lead analytics
const leadAnalytics = await api.analytics.getLeads()

// Get invoice analytics
const invoiceAnalytics = await api.analytics.getInvoices()

// Get AI insights
const insights = await api.analytics.getAiInsights()
```

#### Integrations

```typescript
// Get all integrations
const integrations = await api.integrations.getAll()

// Get integration by provider
const integration = await api.integrations.getByProvider('stripe')

// Connect integration
await api.integrations.connect('stripe', { apiKey: '...' })

// Disconnect integration
await api.integrations.disconnect('stripe')

// Sync integration data
await api.integrations.sync('stripe')
```

### Error Handling

The API client throws `ApiError` on failure:

```typescript
import { ApiError } from '@/lib/api'

try {
  const data = await api.invoices.getAll()
} catch (error) {
  if (error instanceof ApiError) {
    console.log(`Error ${error.status}: ${error.message}`)
  }
}
```

### Token Management

JWT tokens are stored in localStorage under `access_token`. The API client automatically includes the token in requests via `getToken()` function.
