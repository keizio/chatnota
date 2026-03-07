# SPEC.md - Bright Flow Technical Specification

## 1. Project Overview

### Project Name
**Bright Flow** - AI-powered Social Commerce Platform

### Core Functionality
An AI-powered social commerce platform that helps businesses identify leads from social media interactions, automate invoice generation, and track revenue analytics in real-time.

### Target Users
- Freelancers and small business owners
- Sales teams managing social media leads
- Service providers needing invoice management

---

## 2. Technology Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16.x |
| UI Library | React 19 |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui (Radix UI primitives) |
| Icons | Lucide React |
| Charts | Recharts |
| Forms | react-hook-form + zod |
| Date Handling | date-fns |
| Class Utilities | clsx, tailwind-merge |

---

## 3. Application Structure

### Route Hierarchy

```
/                           # Landing page (public)
/login                      # Login page
/register                   # Registration page
/forgot-password            # Password recovery
/terms                      # Terms of service
/privacy                    # Privacy policy

/user                       # Dashboard (authenticated)
/user/inbox                 # Social inbox - lead pipeline
/user/invoice               # Create new invoice
/user/invoice-list          # Invoice management
/user/invoice-detail        # Invoice details view
/user/review                # Review/approval workflow
/user/integrations          # Third-party integrations
/user/settings              # Settings overview
/user/settings/profile      # Profile settings
/user/settings/banking      # Banking/payment settings
/user/settings/security    # Security settings
/user/settings/tax-shipping # Tax & shipping settings
/user/settings/ai-confidence # AI confidence settings
```

### Component Architecture

```
/components
  /ui                    # shadcn/ui base components
    - button.tsx
    - input.tsx
    - checkbox.tsx
    - dialog.tsx
    - select.tsx
    - table.tsx
    - avatar.tsx
    - badge.tsx
    - ...
  /icons                 # Custom icon components
    - Logo.tsx
    - SocialIcons.tsx
  Dashboard.tsx          # Main dashboard with charts
  Sidebar.tsx            # Navigation sidebar
  InvoiceList.tsx        # Invoice management table
  InvoiceDetail.tsx      # Invoice details view
  InvoicePreview.tsx     # Invoice preview component
  Integrations.tsx       # Third-party integrations
  Analytics.tsx          # Analytics charts
  AccountSummary.tsx     # Account summary widget
  SocialInbox.tsx        # Social lead inbox
  AIInsights.tsx         # AI-powered insights
  PortfolioOverview.tsx  # Portfolio/sales overview
  TransactionList.tsx    # Transaction history
  Settings.tsx          # Settings page
  AgentStatus.tsx       # AI agent status
  Header.tsx            # Page header
  ActionButtons.tsx     # Action button group
  ReviewScreen.tsx      # Review/approval screen
```

### Key Directories

```
/app                     # Next.js App Router pages
  /user                  # Authenticated user routes
  /login, /register      # Auth pages
  /terms, /privacy      # Legal pages
/components             # React components
  /ui                   # shadcn/ui components
  /icons                # Custom icons
/hooks                  # Custom React hooks
  use-mobile.ts         # Mobile detection
  use-toast.ts          # Toast notifications
/lib                    # Utilities
  utils.ts              # cn() utility function
/public                 # Static assets
/styles                 # Global CSS with Tailwind v4
```

---

## 4. Design System

### Brand Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Dark | `#0C2340` | Sidebar, dark backgrounds |
| Primary Dark Alt | `#0f0f0f` | Text on light backgrounds |
| Accent Teal | `#00E6B8` | CTAs, highlights, success states |
| Accent Teal Alt | `#00e6b8` | Hover states |
| Background | `#fafafa` | Page background |
| White | `#ffffff` | Cards, surfaces |

### Color Mapping

- **Primary text**: `#0f0f0f` (dark)
- **Secondary text**: `#6b7280` / `gray-500`
- **Success/Positive**: `#00E6B8` (teal)
- **Error/Negative**: `#f43f5e` / `rose-600`
- **Warning**: `#f59e0b` / `amber-600`
- **Info**: `#8b5cf6` / `violet-600`

### Typography

- **Font Family**: Geist (sans), Geist Mono (mono)
- **Headings**: Bold, dark color (`#0f0f0f`)
- **Body**: Regular weight, gray for secondary
- **Sizes**: Use Tailwind scale (text-sm, text-lg, text-xl, etc.)

### Spacing System

- Base unit: 4px
- Common spacings: 4px (1), 8px (2), 12px (3), 16px (4), 24px (6), 32px (8), 48px (12)
- Card padding: 20px-24px
- Section margins: 24px-32px

### Component Patterns

**Cards**:
- Border radius: `rounded-xl` or `rounded-2xl`
- Border: `border border-gray-100`
- Shadow: `shadow-sm` (default), `shadow-md` (hover)
- Background: white

**Buttons**:
- Primary: `bg-[#00E6B8] text-[#0f0f0f] font-bold`
- Secondary: `bg-[#0f0f0f] text-white`
- Ghost: Transparent with hover state

**Inputs**:
- Border: `border border-gray-200`
- Focus: `focus:ring-2 focus:ring-[#00E6B8]`
- Border radius: `rounded-lg`

---

## 5. Key Features

### 5.1 Dashboard Analytics

**Components**:
- Revenue trend area chart (AreaChart)
- Lead source distribution (PieChart)
- Lead conversion bar chart (BarChart)
- Invoice trend line chart (LineChart)
- KPI stat cards with trend indicators

**Data Displayed**:
- Total Revenue: $52,150 (+12.5%)
- Active Leads: 58 (+23%)
- Sent Invoices: 165 (+8.2%)
- Conversion Rate: 42% (-2.1%)

### 5.2 Social Inbox / Lead Pipeline

**Features**:
- Real-time social media lead detection
- Platform identification (Instagram, WhatsApp, Twitter)
- Intent classification (high interest, price request, problem match)
- One-click invoice creation

**Lead Data Model**:
```typescript
interface SocialLead {
  id: string;
  platform: 'instagram' | 'whatsapp' | 'twitter';
  author: string;
  message: string;
  timestamp: string;
  intent: string;
}
```

### 5.3 Invoice Management

**Features**:
- Invoice list with search and filters
- Status tracking: draft, pending, paid, overdue
- Bulk actions (select, download, send)
- Client information display

**Invoice Data Model**:
```typescript
interface Invoice {
  id: string;
  invoiceNumber: string;
  client: string;
  email: string;
  amount: number;
  status: 'paid' | 'pending' | 'draft' | 'overdue';
  date: string;
  dueDate: string;
}
```

**Status Colors**:
- Paid: Emerald (`bg-emerald-50 text-emerald-700`)
- Pending: Amber (`bg-amber-50 text-amber-700`)
- Draft: Gray (`bg-gray-50 text-gray-600`)
- Overdue: Rose (`bg-rose-50 text-rose-700`)

### 5.4 Integrations

**Supported Platforms**:
- **Social**: Instagram Business, WhatsApp Business, TikTok Shop, X (Twitter)
- **Payment**: Stripe
- **Accounting**: QuickBooks

**Categories**:
- Social & Sales Channels
- Payments & Billing
- Accounting & Finance

### 5.5 Authentication

**Pages**:
- Login with email/password
- Social login (Google, GitHub)
- Registration
- Password recovery

**Features**:
- Form validation
- Loading states
- Remember me option
- Responsive design

---

## 6. Data Models

### 6.1 User
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'admin' | 'user';
}
```

### 6.2 Invoice
```typescript
interface Invoice {
  id: string;
  invoiceNumber: string;
  client: string;
  email: string;
  amount: number;
  status: 'draft' | 'pending' | 'paid' | 'overdue';
  date: string;
  dueDate: string;
  items?: InvoiceItem[];
}
```

### 6.3 Social Lead
```typescript
interface SocialLead {
  id: string;
  platform: 'instagram' | 'whatsapp' | 'twitter';
  author: string;
  message: string;
  timestamp: string;
  intent: 'high_interest' | 'price_request' | 'problem_match' | 'enterprise_request';
}
```

---

## 7. Component Patterns

### Client Components
Add `'use client'` at the top for:
- Components with state (`useState`, `useReducer`)
- Components with effects (`useEffect`)
- Components using browser APIs
- Event handlers

### Server Components
Default in App Router - no directive needed for:
- Data fetching
- Static layouts
- SEO-critical pages

### shadcn/ui Component Pattern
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
  const Comp = asChild ? Slot : 'button'
  return (
    <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />
  )
}
```

---

## 8. Utility Functions

### cn() - Class Name Merger
```typescript
import { cn } from '@/lib/utils'

// Usage
className={cn(
  "base-styles",
  variant === 'primary' && "primary-styles",
  className
)}
```

### Social Icons Helper
```typescript
import { SocialIcon, getPlatformColor, getPlatformColor } from '@/components/icons/SocialIcons'

// Returns platform-specific styling
<SocialIcon platform="instagram" className="w-5 h-5" />
```

---

## 9. API Routes Structure

Currently no API routes implemented. Future endpoints should follow:

```
/api
  /auth              # Authentication endpoints
  /invoices          # Invoice CRUD
  /leads             # Lead management
  /integrations      # Third-party connections
  /analytics         # Analytics data
```

---

## 10. Environment Variables

Required environment variables (to be configured):

```env
# Authentication
NEXTAUTH_SECRET=
NEXTAUTH_URL=

# Database (future)
DATABASE_URL=

# Third-party APIs (future)
STRIPE_SECRET_KEY=
INSTAGRAM_API_KEY=
WHATSAPP_API_KEY=
```

---

## 11. Development Guidelines

### Code Style
- Use TypeScript strict mode
- Follow existing component patterns
- Use path aliases (`@/components`, `@/lib`, etc.)
- Prefer functional components with hooks
- Use explicit return types for functions

### CSS/Tailwind
- Use Tailwind utility classes
- Use `cn()` for conditional classes
- Define custom colors in `globals.css`
- Follow the design system tokens

### Testing
- No tests currently exist
- Recommended: Vitest or Jest
- Place tests alongside components

### Linting
- Run `npm run lint` before commits
- ESLint is configured

---

## 12. Build & Deployment

### Development
```bash
npm run dev    # Start dev server on port 3000
```

### Production
```bash
npm run build  # Build for production
npm run start  # Start production server
```

### Linting
```bash
npm run lint   # Run ESLint
```

---

## 13. Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

---

## 14. Accessibility

- Use semantic HTML elements
- Maintain proper contrast ratios
- Include alt text for images
- Support keyboard navigation
- Use ARIA labels where needed

---

## 15. Performance Considerations

- Use Next.js Image component for images
- Implement code splitting per route
- Lazy load heavy components (charts)
- Optimize fonts with `next/font`
- Minimize client-side bundles

---

## 16. Security

- Environment variables for secrets
- CSRF protection (Next.js built-in)
- XSS prevention (React escaping)
- Use HTTPS in production
- Input validation with zod
