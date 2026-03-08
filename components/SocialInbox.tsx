'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SocialIcon } from '@/components/icons/SocialIcons';
import { api } from '@/lib/api';
import { ArrowLeftIcon, SendIcon } from '@/components/icons/Icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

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

const getAiTagColor = (tag: string): { bg: string; text: string } => {
  if (tag === 'high_interest' || tag === 'Lead Bernilai Tinggi') {
    return { bg: 'bg-[#98FF98]', text: 'text-[#1A5A1A]' };
  }
  if (tag === 'price_request' || tag === 'Minat Pembelian Ditemukan') {
    return { bg: 'bg-[#FFD700]', text: 'text-[#4A4000]' };
  }
  if (tag === 'enterprise_request' || tag === 'Tanya Bulk') {
    return { bg: 'bg-[#E6E6FA]', text: 'text-[#4A3A8A]' };
  }
  return { bg: 'bg-[#E0E0E0]', text: 'text-[#1A1A1A]' };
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

function ConversationItem({
  conversation,
  isSelected,
  onClick,
}: {
  conversation: Conversation;
  isSelected: boolean;
  onClick: () => void;
}) {
  const tagColors = getAiTagColor(conversation.aiTag);

  return (
    <div
      onClick={onClick}
      className={cn(
        'p-4 border-b border-gray-100 cursor-pointer transition-all duration-200 hover:bg-gray-50',
        isSelected && 'bg-gray-50',
        conversation.isPurchaseIntent && 'border-l-4 border-l-[#00FFCC]'
      )}
    >
      <div className="flex items-start gap-3">
        <Avatar className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400">
          <SocialIcon platform={conversation.platform} className="w-5 h-5 text-white" />
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <p className="font-semibold text-sm text-[#0f0f0f] truncate">{conversation.username}</p>
          </div>
          <p className="text-xs text-gray-500 truncate mb-1">
            {conversation.message}
          </p>
          <div className="flex items-center gap-2">
            <Badge className={cn(tagColors.bg, tagColors.text, 'border-0')}>
              {getAiTagLabel(conversation.aiTag)}
            </Badge>
            <span className="text-[10px] text-gray-400">{conversation.timestamp}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChatBubble({ message }: { message: Message }) {
  return (
    <div className={cn('flex', message.sender === 'user' ? 'justify-end' : 'justify-start')}>
      <div
        className={cn(
          'max-w-[70%] p-4 rounded-2xl',
          message.sender === 'user'
            ? 'bg-[#0f0f0f] text-white'
            : 'bg-gray-100 text-[#0f0f0f]'
        )}
      >
        <p className="text-sm">{message.content}</p>
        <p className={cn('text-[10px] mt-2', message.sender === 'user' ? 'text-gray-400' : 'text-gray-500')}>
          {message.timestamp}
        </p>
      </div>
    </div>
  );
}

export default function SocialInbox() {
  const router = useRouter();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [invoiceSent, setInvoiceSent] = useState(false);
  const [showChatOnMobile, setShowChatOnMobile] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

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

  const filteredConversations = conversations.filter((conv) =>
    conv.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.message.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tagColors = selectedConversation ? getAiTagColor(selectedConversation.aiTag) : getAiTagColor('new');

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
        <Card className={cn(
          'w-full md:w-80 flex-shrink-0 flex flex-col overflow-hidden',
          showChatOnMobile ? 'hidden lg:flex' : 'flex'
        )}>
          <div className="p-4 border-b">
            <Input
              type="text"
              placeholder="Cari percakapan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-gray-50"
            />
          </div>
          <ScrollArea className="flex-1">
            {filteredConversations.map((conversation) => (
              <ConversationItem
                key={conversation.id}
                conversation={conversation}
                isSelected={selectedConversation?.id === conversation.id}
                onClick={() => handleSelectConversation(conversation)}
              />
            ))}
          </ScrollArea>
        </Card>

        <Card className={cn(
          'flex-1 flex flex-col overflow-hidden',
          showChatOnMobile ? 'flex' : 'hidden lg:flex'
        )}>
          <div className="p-4 border-b bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleBackToList}
                  className="lg:hidden"
                >
                  <ArrowLeftIcon className="w-5 h-5" />
                </Button>
                <Avatar className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400">
                  <SocialIcon platform={selectedConversation?.platform || 'instagram'} className="w-5 h-5 text-white" />
                </Avatar>
                <div>
                  <p className="font-semibold text-[#0f0f0f]">{selectedConversation?.username || 'Unknown'}</p>
                  <p className="text-xs text-gray-500">Instagram</p>
                </div>
              </div>
              <Badge className={cn(tagColors.bg, tagColors.text, 'border-0')}>
                {getAiTagLabel(selectedConversation?.aiTag || 'new')}
              </Badge>
            </div>
          </div>

          <ScrollArea className="flex-1 p-6">
            <div className="space-y-4">
              {messages.map((message) => (
                <ChatBubble key={message.id} message={message} />
              ))}
            </div>
          </ScrollArea>

          {selectedConversation?.isPurchaseIntent && !invoiceSent && (
            <div className="px-6 py-4 border-t bg-green-50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-[#0f0f0f]">Minat Pembelian Terdeteksi</span>
                <span className="text-xs text-[#00CC99]">AI merekomendasikan aksi</span>
              </div>
              <Button onClick={handleApproveInvoice}>
                Tinjau Invoice
              </Button>
            </div>
          )}

          {invoiceSent && (
            <div className="px-6 py-4 border-t bg-green-50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-[#00CC99]">✓ Invoice Terkirim</span>
                <span className="text-xs text-gray-500">Menunggu pembayaran</span>
              </div>
            </div>
          )}

          <div className="p-4 border-t">
            <div className="flex items-center gap-3">
              <Input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ketik pesan..."
                className="flex-1 bg-gray-50"
              />
              <Button onClick={handleSendMessage} className="gap-2">
                <SendIcon />
                Kirim
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </main>
  );
}
