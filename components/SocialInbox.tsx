'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { SocialIcon } from '@/components/icons/SocialIcons';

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
}

const conversations: Conversation[] = [
  {
    id: '1',
    username: 'Username123',
    platform: 'instagram',
    message: 'Hey! Saya lihat produk Anda dan saya suka. Berapa harga paket premium?',
    timestamp: '2 menit lalu',
    aiTag: 'Minat Pembelian Ditemukan',
    isPurchaseIntent: true,
    messages: [
      { id: 'm1', sender: 'customer', content: 'Hey! Saya lihat produk Anda dan saya suka. Berapa harga paket premium?', timestamp: '2 menit lalu' },
      { id: 'm2', sender: 'user', content: 'Hi! Terima kasih sudah menghubungi. Paket premium kami $199/bulan. Ingin detail lebih lanjut?', timestamp: '1 menit lalu' },
      { id: 'm3', sender: 'customer', content: 'Ya, tolong! Apakah termasuk semua fitur?', timestamp: '30 detik lalu' },
    ],
  },
  {
    id: '2',
    username: 'Fashionista_Sarah',
    platform: 'instagram',
    message: 'Halo! Pertanyaan cepat - apakah Anda pengiriman internasional?',
    timestamp: '15 menit lalu',
    aiTag: 'Tanya Produk',
    messages: [
      { id: 'm1', sender: 'customer', content: 'Halo! Pertanyaan cepat - apakah Anda pengiriman internasional?', timestamp: '15 menit lalu' },
    ],
  },
  {
    id: '3',
    username: 'TechGuru_Mike',
    platform: 'instagram',
    message: 'Produk Anda terlihat sempurna untuk kebutuhan startup kami. Bisakah kita jadwalkan panggilan?',
    timestamp: '1 jam lalu',
    aiTag: 'Lead Bernilai Tinggi',
    messages: [
      { id: 'm1', sender: 'customer', content: 'Produk Anda terlihat sempurna untuk kebutuhan startup kami. Bisakah kita jadwalkan panggilan?', timestamp: '1 jam lalu' },
    ],
  },
  {
    id: '4',
    username: 'BusinessOwner_Jen',
    platform: 'instagram',
    message: 'Apakah ada diskon untuk pesanan bulk? Kami butuh sekitar 50 unit.',
    timestamp: '3 jam lalu',
    aiTag: 'Tanya Bulk',
    isPurchaseIntent: true,
    messages: [
      { id: 'm1', sender: 'customer', content: 'Apakah ada diskon untuk pesanan bulk? Kami butuh sekitar 50 unit.', timestamp: '3 jam lalu' },
    ],
  },
];

const getAiTagColor = (tag: string): string => {
  if (tag === 'Minat Pembelian Ditemukan') {
    return 'bg-[#98FF98] text-[#1A5A1A]';
  }
  if (tag === 'Lead Bernilai Tinggi') {
    return 'bg-[#FFD700] text-[#4A4000]';
  }
  if (tag === 'Tanya Bulk') {
    return 'bg-[#E6E6FA] text-[#4A3A8A]';
  }
  return 'bg-[#E0E0E0] text-[#1A1A1A]';
};

export default function SocialInbox() {
  const router = useRouter();
  const [selectedConversation, setSelectedConversation] = useState<Conversation>(conversations[0]);
  const [messageInput, setMessageInput] = useState('');
  const [messages, setMessages] = useState<Message[]>(conversations[0].messages);
  const [invoiceSent, setInvoiceSent] = useState(false);
  const [showChatOnMobile, setShowChatOnMobile] = useState(false);

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;
    
    const newMessage: Message = {
      id: `m${Date.now()}`,
      sender: 'user',
      content: messageInput,
      timestamp: 'Just now',
    };
    
    setMessages([...messages, newMessage]);
    setMessageInput('');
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
    const customerData = {
      username: selectedConversation.username,
      platform: selectedConversation.platform,
      message: selectedConversation.message,
      aiTag: selectedConversation.aiTag,
      isPurchaseIntent: selectedConversation.isPurchaseIntent || false,
    };
    
    localStorage.setItem('customerData', JSON.stringify(customerData));
    router.push('/user/review')
  };

  const handleGenerateInvoice = () => {
    setInvoiceSent(true);
    
    const invoiceMessage: Message = {
      id: `m${Date.now()}`,
      sender: 'user',
      content: '🎉 Invoice sent! Please find your payment link below.',
      timestamp: 'Just now',
    };
    setMessages([...messages, invoiceMessage]);
  };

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
              className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg text-sm font-medium focus:outline-none focus:border-[#00FFCC] focus:ring-2 focus:ring-[#00FFCC]/20 transition-all"
            />
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => handleSelectConversation(conversation)}
                className={`p-4 border-b border-gray-100 cursor-pointer transition-all duration-200 hover:bg-gray-50 ${
                  selectedConversation.id === conversation.id ? 'bg-gray-50' : ''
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
                    <SocialIcon platform={selectedConversation.platform} className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0f0f0f]">{selectedConversation.username}</p>
                    <p className="text-xs text-gray-500">Instagram</p>
                  </div>
                </div>
              </div>
              <span
                className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider ${getAiTagColor(
                  selectedConversation.aiTag
                )}`}
              >
                {selectedConversation.aiTag}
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

          {selectedConversation.isPurchaseIntent && !invoiceSent && (
            <div className="px-6 py-4 border-t border-gray-100 bg-green-50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-[#0f0f0f]">Minat Pembelian Terdeteksi</span>
                <span className="text-xs text-[#00CC99]">AI merekomendasikan aksi</span>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={handleApproveInvoice}
                  className="px-5 py-2.5 text-sm font-bold bg-[#00FFCC] text-[#0f0f0f] rounded-lg hover:bg-[#00e6b8] transition-colors"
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
                className="flex-1 px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium focus:outline-none focus:border-[#00FFCC] focus:ring-2 focus:ring-[#00FFCC]/20 transition-all"
              />
              <button
                onClick={handleSendMessage}
                className="px-6 py-3 bg-[#00FFCC] text-[#0f0f0f] font-bold rounded-xl hover:bg-[#00e6b8] transition-colors flex items-center gap-2"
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
