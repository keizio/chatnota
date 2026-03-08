'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SocialIcon } from '@/components/icons/SocialIcons';
import { api } from '@/lib/api';
import { ArrowLeftIcon, SendIcon, SearchIcon, SparklesIcon } from '@/components/icons/Icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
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

const getAiTagColor = (tag: string): { bg: string; text: string; dot: string } => {
  if (tag === 'high_interest' || tag === 'Lead Bernilai Tinggi') {
    return { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' };
  }
  if (tag === 'price_request' || tag === 'Minat Pembelian Ditemukan') {
    return { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' };
  }
  if (tag === 'enterprise_request' || tag === 'Tanya Bulk') {
    return { bg: 'bg-violet-50', text: 'text-violet-700', dot: 'bg-violet-500' };
  }
  if (tag === 'converted' || tag === 'Dikonversi') {
    return { bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-500' };
  }
  return { bg: 'bg-gray-50', text: 'text-gray-600', dot: 'bg-gray-400' };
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

const platformLabels: Record<string, string> = {
  instagram: 'Instagram',
  whatsapp: 'WhatsApp',
  twitter: 'Twitter',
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
        'p-4 cursor-pointer transition-colors hover:bg-muted/50 border-b border-border',
        isSelected && 'bg-muted'
      )}
    >
      <div className="flex items-start gap-3">
        <div className="relative">
          <Avatar className="w-11 h-11">
            <AvatarFallback className="bg-gradient-to-br from-primary to-primary/60 text-primary-foreground font-medium">
              {conversation.username.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <span className={cn('absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-background', getAiTagColor(conversation.aiTag).dot)} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <p className="font-medium text-sm truncate">{conversation.username}</p>
            <span className="text-xs text-muted-foreground shrink-0">{conversation.timestamp}</span>
          </div>
          <p className="text-xs text-muted-foreground line-clamp-1 mb-2">
            {conversation.message}
          </p>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className={cn(tagColors.bg, tagColors.text, 'border-0 text-[11px] px-2 py-0')}>
              {getAiTagLabel(conversation.aiTag)}
            </Badge>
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
          'max-w-[75%] px-4 py-3 rounded-2xl text-sm',
          message.sender === 'user'
            ? 'bg-primary text-primary-foreground rounded-br-md'
            : 'bg-muted text-foreground rounded-bl-md'
        )}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
        <p className={cn('text-[11px] mt-1.5 opacity-70', message.sender === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground')}>
          {message.timestamp}
        </p>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
        <SparklesIcon className="w-8 h-8 text-muted-foreground" />
      </div>
      <h3 className="font-semibold text-lg mb-2">Belum Ada Percakapan</h3>
      <p className="text-sm text-muted-foreground max-w-xs">
        Percakapan dari media sosial akan muncul di sini saat customers menghubungi Anda.
      </p>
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
      content: 'Invoice sent! Please find your payment link below.',
      timestamp: 'Baru saja',
    };
    setMessages([...messages, invoiceMessage]);
  };

  const filteredConversations = conversations.filter((conv) =>
    conv.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.message.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedTagColors = selectedConversation ? getAiTagColor(selectedConversation.aiTag) : getAiTagColor('new');

  if (isLoading) {
    return (
      <main className="p-6 lg:p-8">
        <div className="flex items-center justify-center h-[calc(100vh-180px)]">
          <div className="animate-spin rounded-full h-10 w-10 border-2 border-primary border-t-transparent"></div>
        </div>
      </main>
    );
  }

  return (
    <main className="p-4 lg:p-6 h-[calc(100vh-64px)]">
      <div className="mb-4 lg:mb-6">
        <h1 className="text-2xl font-bold">Kotak Masuk Sosial</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Manajemen percakapan berbasis AI
        </p>
      </div>

      <div className="flex gap-4 lg:gap-6 h-[calc(100vh-180px)]">
        <Card className={cn(
          'w-full md:w-80 flex-shrink-0 flex flex-col overflow-hidden',
          showChatOnMobile ? 'hidden lg:flex' : 'flex'
        )}>
          <div className="p-3 border-b">
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Cari percakapan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-muted/50"
              />
            </div>
          </div>
          <ScrollArea className="flex-1">
            {filteredConversations.length === 0 ? (
              <div className="p-4 text-center text-sm text-muted-foreground">
                Tidak ada percakapan
              </div>
            ) : (
              filteredConversations.map((conversation) => (
                <ConversationItem
                  key={conversation.id}
                  conversation={conversation}
                  isSelected={selectedConversation?.id === conversation.id}
                  onClick={() => handleSelectConversation(conversation)}
                />
              ))
            )}
          </ScrollArea>
        </Card>

        <Card className={cn(
          'flex-1 flex flex-col overflow-hidden',
          showChatOnMobile ? 'flex' : 'hidden lg:flex'
        )}>
          {!selectedConversation ? (
            <EmptyState />
          ) : (
            <>
              <CardHeader className="p-4 border-b bg-muted/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleBackToList}
                      className="lg:hidden"
                    >
                      <ArrowLeftIcon className="w-4 h-4" />
                    </Button>
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-gradient-to-br from-primary to-primary/60 text-primary-foreground font-medium">
                        {selectedConversation.username.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{selectedConversation.username}</p>
                      <p className="text-xs text-muted-foreground">{platformLabels[selectedConversation.platform]}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className={cn(selectedTagColors.bg, selectedTagColors.text, 'border-0 text-xs')}>
                    {getAiTagLabel(selectedConversation.aiTag)}
                  </Badge>
                </div>
              </CardHeader>

              <ScrollArea className="flex-1 p-4">
                <div className="space-y-3">
                  {messages.length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-sm text-muted-foreground">Mulai percakapan dengan customer</p>
                    </div>
                  ) : (
                    messages.map((message) => (
                      <ChatBubble key={message.id} message={message} />
                    ))
                  )}
                </div>
              </ScrollArea>

              {selectedConversation.isPurchaseIntent && !invoiceSent && (
                <div className="px-4 py-3 border-t bg-amber-50 dark:bg-amber-950/20 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <SparklesIcon className="w-4 h-4 text-amber-600" />
                    <span className="text-sm font-medium text-amber-900 dark:text-amber-400">Minat Pembelian Terdeteksi</span>
                  </div>
                  <Button size="sm" onClick={handleApproveInvoice}>
                    Tinjau Invoice
                  </Button>
                </div>
              )}

              {invoiceSent && (
                <div className="px-4 py-3 border-t bg-emerald-50 dark:bg-emerald-950/20 flex items-center gap-2">
                  <span className="text-sm font-medium text-emerald-700">Invoice Terkirim</span>
                  <span className="text-xs text-muted-foreground">Menunggu pembayaran</span>
                </div>
              )}

              <div className="p-4 border-t">
                <div className="flex items-center gap-2">
                  <Input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Ketik pesan..."
                    className="flex-1"
                  />
                  <Button onClick={handleSendMessage} size="icon" className="shrink-0">
                    <SendIcon className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </Card>
      </div>
    </main>
  );
}
