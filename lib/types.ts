export type Platform = 'instagram' | 'whatsapp' | 'twitter' | 'tiktok' | 'facebook';

export type LeadIntent = 
  | 'high_interest'
  | 'price_request'
  | 'problem_match'
  | 'enterprise_request'
  | 'support'
  | 'general';

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'converted' | 'lost' | 'spam';

export interface ExtractedData {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  budget?: string;
  timeline?: string;
}

export interface LeadInteraction {
  id: string;
  leadId: string;
  type: 'reply' | 'create_invoice' | 'add_note' | 'status_change';
  content?: string;
  metadata?: Record<string, unknown>;
  createdAt: Date;
}

export interface Lead {
  id: string;
  userId: string;
  platform: Platform;
  platformMessageId: string;
  authorName: string;
  authorUsername?: string;
  authorAvatar?: string;
  message: string;
  originalMessage?: string;
  messageTranslated?: string;
  intent: LeadIntent;
  confidenceScore: number;
  status: LeadStatus;
  convertedToInvoiceId?: string;
  interactions?: LeadInteraction[];
  extractedData?: ExtractedData;
  processedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  clientName?: string;
  clientEmail?: string;
  clientPhone?: string;
}

export interface CreateLeadInteractionInput {
  type: 'reply' | 'create_invoice' | 'add_note' | 'status_change';
  content?: string;
  metadata?: Record<string, unknown>;
}

export interface ConvertLeadToInvoiceInput {
  clientName: string;
  clientEmail: string;
  items?: Array<{
    description: string;
    quantity: number;
    unitPrice: number;
  }>;
}

export interface LeadStats {
  total: number;
  new: number;
  contacted: number;
  qualified: number;
  converted: number;
  lost: number;
  spam: number;
  byPlatform: Record<Platform, number>;
  byIntent: Record<LeadIntent, number>;
}
