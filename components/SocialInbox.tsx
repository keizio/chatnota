'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SocialIcon } from '@/components/icons/SocialIcons';
import { api } from '@/lib/api';

interface Message {
  id: string;
  sender: 'user' | 'customer';
  content: string;
  timestamp: string;
}

interface Conversation {
  id: string;
  username: string;
  platform: 'instagram' | 'whatsapp' | 'twitter';
  message: string;
  timestamp: string;
  aiTag: string;
  isPurchaseIntent?: boolean;
  messages: Message[];
  status: string;
}

const getAiTagColor = (tag: string): string => {
  if (tag === 'high_interest' || tag === 'Lead Bernilai Tinggi') {
    return 'bg-[#98FF98] text-[#1A5A1A]';
  }
  if (tag === 'price_request' || tag === 'Minat Pembelian Ditemukan') {
    return 'bg-[#FFD700] text-[#4A4000]';
  }
  if (tag === 'enterprise_request' || tag === 'Tanya Bulk') {
    return 'bg-[#E6E6FA] text-[#4A3A8A]';
  }
  return 'bg-[#E0E0E0] text-[#1A1A1A]';
};

const getAiTagLabel = (tag: string): string => {
  const tagMap: Record<string, string> = {
    high_interest: 'Lead Bernilai Tinggi',
    price_request: 'Minat Pembelian Ditemukan',
    enterprise_request: 'Tanya Bulk',
    problem_match: 'Cocok dengan Masalah',
    support: 'Dukungan',
    general: 'Umum',
    new: 'Baru',
    contacted: 'Dihubungi',
    qualified: 'Qualified',
    converted: 'Dikonversi',
    lost: 'Lost',
    spam: 'Spam',
  };
  return tagMap[tag] || tag;
};

export default function SocialInbox() {
  const router = useRouter();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [invoiceSent, setInvoiceSent] = useState(false);
  const [showChatOnMobile, setShowChatOnMobile] = useState(false);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const leads = await api.leads.getAll();
        const formattedConversations: Conversation[] = leads.map((lead: any) => ({
          id: lead.id,
          username: lead.clientName || lead.clientEmail?.split('@')[0] || 'Unknown',
          platform: 'instagram',
          message: lead.message || 'No message',
          timestamp: lead.createdAt ? new Date(lead.createdAt).toLocaleDateString('id-ID', { minute: '2-digit', hour: '2-digit' }) : 'Baru',
          aiTag: lead.intent || lead.status || 'new',
          isPurchaseIntent: lead.intent === 'high_interest' || lead.intent === 'price_request',
          messages: [],
          status: lead.status,
        }));
        setConversations(formattedConversations);
        if (formattedConversations.length > 0) {
          setSelectedConversation(formattedConversations[0]);
          setMessages(formattedConversations[0].messages);
        }
      } catch (error) {
        console.error('Failed to fetch leads:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLeads();
  }, []);

  const handleSendMessage = async () => {
    if (!messageInput.trim() || !selectedConversation) return;
    
    const newMessage: Message = {
      id: `m${Date.now()}`,
      sender: 'user',
      content: messageInput,
      timestamp: 'Baru saja',
    };
    
    setMessages([...messages, newMessage]);
    setMessageInput('');

    try {
      await api.leads.createInteraction(selectedConversation.id, {
        type: 'reply',
        content: messageInput,
      });
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleSelectConversation = (conversation: Conversation) => {
    setSelectedConversation(conversation);
    setMessages(conversation.messages);
    setInvoiceSent(false);
    setShowChatOnMobile(true);
  };

  const handleBackToList = () => {
    setShowChatOnMobile(false);
  };

  const handleApproveInvoice = () => {
    if (!selectedConversation) return;
    
    router.push(`/user/review?leadId=${selectedConversation.id}`);
  };

  const handleGenerateInvoice = () => {
    setInvoiceSent(true);
    
    const invoiceMessage: Message = {
      id: `m${Date.now()}`,
      sender: 'user',
      content: '🎉 Invoice sent! Please find your payment link below.',
      timestamp: 'Baru saja',
    };
    setMessages([...messages, invoiceMessage]);
  };

  if (isLoading) {
    return (
      <main className="p-8 relative z-10">
        <div className="flex items-center justify-center h-[calc(100vh-150px)]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#00E6B8]"></div>
        </div>
      </main>
    );
  }

  return (
    <main className="p-8 relative z-10">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#0f0f0f] mb-1">Kotak Masuk Sosial</h1>
        <p className="text-sm text-gray-500">
          Manajemen percakapan berbasis AI
        </p>
      </div>

      <div className="flex gap-6 h-[calc(100vh-150px)]">
        {/* Chat List - always visible on desktop, hidden on mobile when chat is open */}
        <div className={`
          w-full md:w-80 flex-shrink-0 flex flex-col bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm
          ${showChatOnMobile ? 'hidden lg:flex' : 'flex'}
        `}>
          <div className="p-4 border-b border-gray-100">
            <input
              type="text"
              placeholder="Cari percakapan..."
              className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg text-sm font-medium focus:outline-none focus:border-[#00E6B8] focus:ring-2 focus:ring-[#00E6B8]/20 transition-all"
            />
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => handleSelectConversation(conversation)}
                className={`p-4 border-b border-gray-100 cursor-pointer transition-all duration-200 hover:bg-gray-50 ${
                  selectedConversation?.id === conversation.id ? 'bg-gray-50' : ''
                } ${conversation.isPurchaseIntent ? 'border-l-4 border-l-[#00FFCC]' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center">
                      <SocialIcon platform={conversation.platform} className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-sm text-[#0f0f0f] truncate">{conversation.username}</p>
                    </div>
                    <p className="text-xs text-gray-500 truncate mb-1">
                      {conversation.message}
                    </p>
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded text-[10px] font-semibold uppercase tracking-wider ${getAiTagColor(
                          conversation.aiTag
                        )}`}
                      >
                        {conversation.aiTag}
                      </span>
                      <span className="text-[10px] text-gray-400">{conversation.timestamp}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat View - hidden on mobile unless chat is selected */}
        <div className={`
          flex-1 flex flex-col bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm
          ${showChatOnMobile ? 'flex' : 'hidden lg:flex'}
        `}>
          <div className="p-4 border-b border-gray-100 bg-gray-50">
            <div className="flex items-center justify-between">
              {/* Mobile Back Button */}
              <div className='flex'>
                <button 
                  onClick={handleBackToList}
                  className="lg:hidden mr-2 p-2 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 text-[#0f0f0f]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                </button>
                
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center">
                    <SocialIcon platform={selectedConversation?.platform || 'instagram'} className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0f0f0f]">{selectedConversation?.username || 'Unknown'}</p>
                    <p className="text-xs text-gray-500">Instagram</p>
                  </div>
                </div>
              </div>
              <span
                className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider ${getAiTagColor(
                  selectedConversation?.aiTag || 'new'
                )}`}
              >
                {getAiTagLabel(selectedConversation?.aiTag || 'new')}
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] p-4 rounded-2xl ${
                    message.sender === 'user'
                      ? 'bg-[#0f0f0f] text-white'
                      : 'bg-gray-100 text-[#0f0f0f]'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p className={`text-[10px] mt-2 ${message.sender === 'user' ? 'text-gray-400' : 'text-gray-500'}`}>
                    {message.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {selectedConversation?.isPurchaseIntent && !invoiceSent && (
            <div className="px-6 py-4 border-t border-gray-100 bg-green-50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-[#0f0f0f]">Minat Pembelian Terdeteksi</span>
                <span className="text-xs text-[#00CC99]">AI merekomendasikan aksi</span>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={handleApproveInvoice}
                  className="px-5 py-2.5 text-sm font-bold bg-[#00E6B8] text-[#0f0f0f] rounded-lg hover:bg-[#00e6b8] transition-colors"
                >
                  Tinjau Invoice
                </button>
              </div>
            </div>
          )}

          {invoiceSent && (
            <div className="px-6 py-4 border-t border-gray-100 bg-green-50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-[#00CC99]">✓ Invoice Terkirim</span>
                <span className="text-xs text-gray-500">Menunggu pembayaran</span>
              </div>
            </div>
          )}

          <div className="p-4 border-t border-gray-100">
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ketik pesan..."
                className="flex-1 px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium focus:outline-none focus:border-[#00E6B8] focus:ring-2 focus:ring-[#00E6B8]/20 transition-all"
              />
              <button
                onClick={handleSendMessage}
                className="px-6 py-3 bg-[#00E6B8] text-[#0f0f0f] font-bold rounded-xl hover:bg-[#00e6b8] transition-colors flex items-center gap-2"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
                Kirim
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
