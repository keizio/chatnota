import { getToken } from './cookies';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://chatnota-api.solutip.com';

export interface Integration {
  id: string;
  userId: string;
  provider: 'instagram' | 'facebook' | 'whatsapp' | 'twitter' | 'tiktok' | 'stripe' | 'xendit' | 'midtrans' | 'mekari' | 'jurnal' | 'kledo' | 'quickbooks' | 'xero';
  status: 'connected' | 'disconnected' | 'error';
  accessToken: string;
  refreshToken?: string;
  expiresAt?: Date;
  credentials?: Record<string, unknown>;
  settings?: Record<string, unknown>;
  lastSyncAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

interface RequestOptions extends RequestInit {
  token?: string;
}

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { token, ...fetchOptions } = options;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const authToken = token || getToken();
  if (authToken) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${authToken}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...fetchOptions,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'An error occurred' }));
    throw new ApiError(response.status, error.message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export const api = {
  auth: {
    googleAuthUrl: () => request<{ url: string }>('/auth/google'),
    googleCallback: (code: string) => request<{ accessToken: string; refreshToken: string }>(`/auth/google/callback?code=${code}`),
    googleTokenExchange: (idToken: string) => request<{ accessToken: string; refreshToken: string }>('/auth/google/token', { method: 'POST', body: JSON.stringify({ idToken }) }),
    register: (data: { email: string; password: string; firstName: string; lastName?: string }) => request<{ accessToken: string; refreshToken: string }>('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
    login: (data: { email: string; password: string }) => request<{ accessToken: string; refreshToken: string }>('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
    logout: () => request('/auth/logout', { method: 'POST' }),
    refresh: (refreshToken: string) => request<{ accessToken: string; refreshToken: string }>('/auth/refresh', { method: 'POST', body: JSON.stringify({ refreshToken }) }),
    getProfile: () => request<{ id: string; email: string; firstName: string; lastName: string; avatar?: string }>('/auth/me'),
    forgotPassword: (email: string) => request('/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) }),
    resetPassword: (token: string, newPassword: string) => request('/auth/reset-password', { method: 'POST', body: JSON.stringify({ token, newPassword }) }),
  },

  users: {
    getProfile: () => request('/users/profile'),
    updateProfile: (data: { firstName?: string; lastName?: string; avatar?: string; preferredPaymentProvider?: 'stripe' | 'xendit' | 'midtrans'; preferences?: object }) => request('/users/profile', { method: 'PATCH', body: JSON.stringify(data) }),
    changePassword: (currentPassword: string, newPassword: string) => request('/users/password', { method: 'PATCH', body: JSON.stringify({ currentPassword, newPassword }) }),
    deleteAccount: () => request('/users/account', { method: 'DELETE' }),
    getTwoFactorStatus: () => request<{ enabled: boolean; secret?: string; otpauthUrl?: string }>('/users/2fa'),
    setupTwoFactor: (code: string) => request('/users/2fa/setup', { method: 'POST', body: JSON.stringify({ code }) }),
    enableTwoFactor: (code: string) => request('/users/2fa/enable', { method: 'POST', body: JSON.stringify({ code }) }),
    disableTwoFactor: (code: string) => request('/users/2fa/disable', { method: 'POST', body: JSON.stringify({ code }) }),
    getSessions: () => request<Array<{ id: string; device: string; location: string; lastActive: string; current: boolean }>>('/users/sessions'),
    revokeSession: (id: string) => request(`/users/sessions/${id}`, { method: 'DELETE' }),
    uploadAvatar: async (file: File) => {
      const formData = new FormData();
      formData.append('file', file);
      const token = getToken();
      const response = await fetch(`${API_BASE_URL}/users/avatar`, {
        method: 'POST',
        headers: token ? { 'Authorization': `Bearer ${token}` } : {},
        body: formData,
      });
      if (!response.ok) throw new ApiError(response.status, 'Failed to upload avatar');
      return response.json();
    },
  },

  invoices: {
    getAll: () => request<Array<{
      id: string;
      clientEmail: string;
      clientName: string;
      clientPhone?: string;
      clientAddress?: string;
      items: Array<{ description: string; quantity: number; unitPrice: number }>;
      taxRate: number;
      discountAmount: number;
      status: 'draft' | 'pending' | 'paid' | 'overdue' | 'cancelled';
      dueDate: string;
      notes?: string;
      total: number;
      createdAt: string;
    }>>('/invoices'),
    getById: (id: string) => request<{
      id: string;
      clientEmail: string;
      clientName: string;
      clientPhone?: string;
      clientAddress?: string;
      items: Array<{ description: string; quantity: number; unitPrice: number }>;
      taxRate: number;
      discountAmount: number;
      status: 'draft' | 'pending' | 'paid' | 'overdue' | 'cancelled';
      dueDate: string;
      notes?: string;
      total: number;
      createdAt: string;
    }>(`/invoices/${id}`),
    create: (data: {
      clientEmail: string;
      clientName: string;
      clientPhone?: string;
      clientAddress?: string;
      items: Array<{ description: string; quantity: number; unitPrice: number }>;
      taxRate?: number;
      discountAmount?: number;
      dueDate?: string;
      notes?: string;
      leadId?: string;
    }) => request('/invoices', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: Partial<{
      clientEmail: string;
      clientName: string;
      clientPhone: string;
      clientAddress: string;
      taxRate: number;
      discountAmount: number;
      status: 'draft' | 'pending' | 'paid' | 'overdue' | 'cancelled';
      dueDate: string;
      notes: string;
    }>) => request(`/invoices/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    delete: (id: string) => request(`/invoices/${id}`, { method: 'DELETE' }),
    send: (id: string) => request(`/invoices/${id}/send`, { method: 'POST' }),
    markPaid: (id: string) => request(`/invoices/${id}/mark-paid`, { method: 'POST' }),
    getPdf: (id: string) => request<Blob>(`/invoices/${id}/pdf`),
  },

  leads: {
    getAll: () => request<Array<{
      id: string;
      clientName: string;
      clientEmail?: string;
      clientPhone?: string;
      message: string;
      messageTranslated?: string;
      intent?: string;
      confidenceScore?: number;
      status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost' | 'spam';
      extractedData?: object;
      createdAt: string;
    }>>('/leads'),
    getStats: () => request<{
      total: number;
      new: number;
      contacted: number;
      qualified: number;
      converted: number;
      lost: number;
    }>('/leads/stats'),
    getById: (id: string) => request<{
      id: string;
      clientName: string;
      clientEmail?: string;
      clientPhone?: string;
      message: string;
      messageTranslated?: string;
      intent?: string;
      confidenceScore?: number;
      status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost' | 'spam';
      extractedData?: object;
      createdAt: string;
    }>(`/leads/${id}`),
    update: (id: string, data: Partial<{
      message: string;
      messageTranslated: string;
      intent: 'high_interest' | 'price_request' | 'problem_match' | 'enterprise_request' | 'support' | 'general';
      confidenceScore: number;
      status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost' | 'spam';
      extractedData: object;
    }>) => request(`/leads/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    delete: (id: string) => request(`/leads/${id}`, { method: 'DELETE' }),
    updateStatus: (id: string, status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost' | 'spam') => request(`/leads/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
    createInteraction: (id: string, data: {
      type: 'reply' | 'create_invoice' | 'add_note' | 'status_change';
      content?: string;
      metadata?: object;
    }) => request(`/leads/${id}/interaction`, { method: 'POST', body: JSON.stringify(data) }),
    convertToInvoice: (id: string, data: {
      clientName: string;
      clientEmail: string;
      clientPhone?: string;
      clientAddress?: string;
      dueDate?: string;
    }) => request(`/leads/${id}/convert`, { method: 'POST', body: JSON.stringify(data) }),
  },

  settings: {
    get: () => request<{
      business: { name: string; logo?: string; address?: string; phone?: string; email?: string; website?: string; taxId?: string };
      invoice: { prefix: string; nextNumber: number; defaultDueDays: number; defaultTaxRate: number; defaultPaymentTerms?: string; notes?: string; footerText?: string };
      ai: { confidenceThreshold: number; autoReply: boolean; autoCreateLead: boolean; sentimentAnalysis: boolean };
      notifications: { newLead: boolean; invoicePaid: boolean; invoiceOverdue: boolean; weeklyReport: boolean };
      banking: { bankName?: string; accountNumber?: string; accountName?: string; swiftCode?: string };
    }>('/settings'),
    update: (data: {
      business?: object;
      invoice?: object;
      ai?: object;
      notifications?: object;
      banking?: object;
    }) => request('/settings', { method: 'PATCH', body: JSON.stringify(data) }),
    updateBusiness: (data: { name?: string; logo?: string; address?: string; phone?: string; email?: string; website?: string; taxId?: string }) => request('/settings/business', { method: 'PATCH', body: JSON.stringify(data) }),
    updateInvoiceSettings: (data: { prefix?: string; nextNumber?: number; defaultDueDays?: number; defaultTaxRate?: number; defaultPaymentTerms?: string; notes?: string; footerText?: string }) => request('/settings/invoice', { method: 'PATCH', body: JSON.stringify(data) }),
    updateAiSettings: (data: { confidenceThreshold?: number; autoReply?: boolean; autoCreateLead?: boolean; sentimentAnalysis?: boolean }) => request('/settings/ai', { method: 'PATCH', body: JSON.stringify(data) }),
    updateNotifications: (data: { newLead?: boolean; invoicePaid?: boolean; invoiceOverdue?: boolean; weeklyReport?: boolean }) => request('/settings/notifications', { method: 'PATCH', body: JSON.stringify(data) }),
    updateBanking: (data: { bankName?: string; accountNumber?: string; accountName?: string; swiftCode?: string }) => request('/settings/banking', { method: 'PATCH', body: JSON.stringify(data) }),
    getTaxZones: () => request<Array<{ id: string; name: string; country: string; state?: string; postalCode?: string; rate: number; isActive: boolean }>>('/settings/tax-zones'),
    addTaxZone: (data: { name: string; country: string; state?: string; postalCode?: string; rate: number; isActive?: boolean }) => request('/settings/tax-zones', { method: 'POST', body: JSON.stringify(data) }),
    updateTaxZone: (id: string, data: { name?: string; country?: string; state?: string; postalCode?: string; rate?: number; isActive?: boolean }) => request(`/settings/tax-zones/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    deleteTaxZone: (id: string) => request(`/settings/tax-zones/${id}`, { method: 'DELETE' }),
    getShippingRules: () => request<Array<{ id: string; name: string; country: string; state?: string; postalCode?: string; method: string; rate: number; freeShippingThreshold?: number; estimatedDays: string; isActive: boolean }>>('/settings/shipping-rules'),
    addShippingRule: (data: { name: string; country: string; state?: string; postalCode?: string; method: string; rate: number; freeShippingThreshold?: number; estimatedDays: string; isActive?: boolean }) => request('/settings/shipping-rules', { method: 'POST', body: JSON.stringify(data) }),
    updateShippingRule: (id: string, data: { name?: string; country?: string; state?: string; postalCode?: string; method?: string; rate?: number; freeShippingThreshold?: number; estimatedDays?: string; isActive?: boolean }) => request(`/settings/shipping-rules/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    deleteShippingRule: (id: string) => request(`/settings/shipping-rules/${id}`, { method: 'DELETE' }),
    getTaxProvider: () => request<{ provider: string; apiKey?: string; enabled: boolean }>('/settings/tax-provider'),
    setTaxProvider: (data: { provider: string; apiKey?: string; enabled: boolean }) => request('/settings/tax-provider', { method: 'POST', body: JSON.stringify(data) }),
  },

  analytics: {
    getDashboard: () => request<{
      revenue: { total: number; change: number };
      invoices: { total: number; paid: number; pending: number; overdue: number };
      leads: { total: number; converted: number; rate: number };
    }>('/analytics/dashboard'),
    getRevenue: (period?: string) => request<Array<{ date: string; amount: number }>>(`/analytics/revenue?${period ? `period=${period}` : ''}`),
    getLeads: () => request<{ total: number; byStatus: Record<string, number>; conversionRate: number }>('/analytics/leads'),
    getInvoices: () => request<{ total: number; byStatus: Record<string, number>; totalRevenue: number }>('/analytics/invoices'),
    getAiInsights: () => request<Array<{ type: string; message: string; date: string }>>('/analytics/ai-insights'),
  },

  integrations: {
    getFacebookAuthUrl: () => request<{ url: string }>('/integrations/facebook'),
    facebookCallback: (code: string, state?: string) => request(`/integrations/facebook/callback?code=${code}${state ? `&state=${state}` : ''}`),
    getInstagramAuthUrl: () => request<{ url: string }>('/integrations/instagram'),
    instagramCallback: (code: string, state?: string) => request(`/integrations/instagram/callback?code=${code}${state ? `&state=${state}` : ''}`),
    getAll: () => request<Array<Integration>>('/integrations'),
    getByProvider: (provider: string) => request<Integration>(`/integrations/${provider}`),
    connect: (provider: string, data?: object) => request(`/integrations/${provider}/connect`, { method: 'POST', body: JSON.stringify(data || {}) }),
    disconnect: (provider: string) => request(`/integrations/${provider}/disconnect`, { method: 'POST' }),
    sync: (provider: string) => request(`/integrations/${provider}/sync`, { method: 'POST' }),
  },

  notifications: {
    send: (type: string, data: object) => request('/notifications/send', { method: 'POST', body: JSON.stringify({ type, data }) }),
    sendEmail: (subject: string, body: string) => request('/notifications/email', { method: 'POST', body: JSON.stringify({ subject, body }) }),
    sendPush: (title: string, body: string) => request('/notifications/push', { method: 'POST', body: JSON.stringify({ title, body }) }),
    sendSms: (message: string) => request('/notifications/sms', { method: 'POST', body: JSON.stringify({ message }) }),
  },

  billing: {
    getPlans: () => request<Array<{
      id: string;
      name: string;
      price: number;
      priceDisplay: string;
      description: string;
      features: string[];
      cta: string;
      popular: boolean;
      isActive: boolean;
      billingPeriod: string;
    }>>('/billing/plans'),

    getSubscription: () => request<{
      id: string;
      userId: string;
      planId: string;
      status: 'active' | 'trialing' | 'cancelled' | 'expired' | 'past_due' | 'canceled';
      startDate: string;
      endDate?: string;
      nextBillingDate?: string;
      amount: number;
      canceledAt?: string;
      cancelAtPeriodEnd: boolean;
      plan: {
        id: string;
        name: string;
        price: number;
        priceDisplay: string;
      };
    }>('/billing/subscription'),

    createSubscription: (data: {
      planId: string;
      provider: 'XENDIT' | 'MIDTRANS';
      customerEmail?: string;
      customerPhone?: string;
    }) => request<{
      subscription: {
        id: string;
        userId: string;
        planId: string;
        status: string;
        startDate: string;
        nextBillingDate: string;
        amount: number;
      };
      checkoutUrl: string;
    }>('/billing/subscription', { method: 'POST', body: JSON.stringify(data) }),

    cancelSubscription: (cancelAtPeriodEnd?: boolean) => request<{
      id: string;
      userId: string;
      planId: string;
      status: string;
      cancelAtPeriodEnd: boolean;
      canceledAt: string;
    }>('/billing/subscription/cancel', { method: 'POST', body: JSON.stringify({ cancelAtPeriodEnd: cancelAtPeriodEnd ?? true }) }),

    reactivateSubscription: () => request<{
      id: string;
      userId: string;
      planId: string;
      status: string;
      cancelAtPeriodEnd: boolean;
    }>('/billing/subscription/reactivate', { method: 'POST' }),

    getHistory: () => request<Array<{
      id: string;
      userId: string;
      plan: string;
      status: string;
      startDate: string;
      amount: number;
      eventType: string;
    }>>('/billing/history'),

    getPaymentMethods: () => request<Array<{
      id: string;
      userId: string;
      type: string;
      provider: string;
      last4: string;
      brand: string;
      expiryMonth: number;
      expiryYear: number;
      isDefault: boolean;
      isActive: boolean;
    }>>('/billing/payment-methods'),

    addPaymentMethod: (data: {
      stripePaymentMethodId: string;
      setAsDefault?: boolean;
    }) => request<{
      id: string;
      userId: string;
      type: string;
      provider: string;
      last4: string;
      brand: string;
      isDefault: boolean;
      isActive: boolean;
    }>('/billing/payment-methods', { method: 'POST', body: JSON.stringify(data) }),

    removePaymentMethod: (id: string) => request<{ message: string }>(`/billing/payment-methods/${id}`, { method: 'DELETE' }),

    setDefaultPaymentMethod: (id: string) => request<{
      id: string;
      userId: string;
      isDefault: boolean;
    }>(`/billing/payment-methods/${id}/default`, { method: 'PATCH' }),

    createPaymentLink: (data: {
      planId: string;
      provider: 'XENDIT' | 'MIDTRANS';
      customerEmail?: string;
      customerName?: string;
      description?: string;
      successRedirectUrl?: string;
      failureRedirectUrl?: string;
      xenditOptions?: {
        invoiceDuration?: number;
      };
      midtransOptions?: {
        enabledPayments?: string[];
        finishUrl?: string;
        unfinishUrl?: string;
        errorUrl?: string;
        expiry?: {
          duration?: number;
          unit?: 'minutes' | 'hours' | 'days';
          startTime?: string;
        };
      };
    }) => request<{
      subscription: {
        id: string;
        userId: string;
        planId: string;
        status: string;
        startDate: string;
        endDate?: string;
        nextBillingDate?: string;
        amount: number;
      };
      checkoutUrl: string;
    }>('/billing/subscription/payment-link', { method: 'POST', body: JSON.stringify(data) }),

    savePaymentMethod: (data: {
      provider: 'XENDIT' | 'MIDTRANS';
      xenditChannelCode?: string;
      xenditChannelProperties?: {
        cardDetails?: {
          cardNumber: string;
          expiryMonth: string;
          expiryYear: string;
          cvn: string;
          cardholderFirstName: string;
          cardholderLastName: string;
          cardholderEmail: string;
        };
      };
      customer?: {
        referenceId?: string;
        type?: 'INDIVIDUAL' | 'BUSINESS';
        givenNames?: string;
        surname?: string;
        email?: string;
        mobileNumber?: string;
      };
      country?: string;
      currency?: string;
      cardNumber?: string;
      cardExpMonth?: string;
      cardExpYear?: string;
      setAsDefault?: boolean;
    }) => request<{
      paymentTokenId?: string;
      savedTokenId?: string;
      status: string;
      message: string;
    }>('/billing/payment-methods/save', { method: 'POST', body: JSON.stringify(data) }),

    createPaymentSubscription: (data: {
      planId: string;
      provider: 'XENDIT' | 'MIDTRANS';
      xenditPaymentMethod?: string;
      midtransPaymentMethod?: string;
      midtransBankCode?: string;
      customerEmail?: string;
      customerPhone?: string;
      successUrl?: string;
      cancelUrl?: string;
    }) => request<{
      subscription: {
        id: string;
        status: string;
        amount: number;
      };
      checkoutUrl: string;
    }>('/billing/subscription/payment', { method: 'POST', body: JSON.stringify(data) }),

    cancelPaymentSubscription: () => request<{
      id: string;
      status: string;
      canceledAt: string;
    }>('/billing/subscription/payment/cancel', { method: 'POST' }),

    pausePaymentSubscription: () => request<{
      id: string;
      status: string;
    }>('/billing/subscription/payment/pause', { method: 'POST' }),

    resumePaymentSubscription: () => request<{
      id: string;
      status: string;
    }>('/billing/subscription/payment/resume', { method: 'POST' }),
  },
};

export { API_BASE_URL, ApiError };
