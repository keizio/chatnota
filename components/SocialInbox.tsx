'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SocialIcon } from '@/components/icons/SocialIcons';
import { api } from '@/lib/api';
import type { Lead } from '@/lib/types';
import { ArrowLeftIcon, SendIcon, SearchIcon, SparklesIcon } from '@/components/icons/Icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
  platform: 'instagram' | 'whatsapp' | 'twitter' | 'tiktok' | 'facebook';
  message: string;
  timestamp: string;
  aiTag: string;
  isPurchaseIntent?: boolean;
  messages: Message[];
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost' | 'spam';
  lead: Lead;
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

  const getPlatformGradient = (platform: string) => {
		switch (platform) {
			case 'instagram':
				return 'from-purple-500 via-pink-500 to-orange-500'
			case 'whatsapp':
				return 'from-green-400 to-green-600'
			case 'twitter':
				return 'from-blue-400 to-blue-600'
			default:
				return 'from-gray-400 to-gray-600'
		}
	}

  return (
		<div
			onClick={onClick}
			className={cn(
				'p-3 cursor-pointer transition-all duration-200 border-b border-gray-100/50',
				isSelected
					? 'bg-gradient-to-r from-[#1877F2]/10 to-transparent border-l-2 border-l-[#1877F2]'
					: 'hover:bg-gray-50/80 hover:shadow-sm',
			)}
		>
			<div className="flex items-start gap-3">
				<div className="relative">
					{conversation.lead.authorAvatar ? (
						<Avatar className="w-11 h-11 shadow-md">
							<AvatarImage src={conversation.lead.authorAvatar} alt={conversation.username} />
							<AvatarFallback className={cn('bg-gradient-to-br text-white font-semibold text-sm', getPlatformGradient(conversation.platform))}>
								{conversation.username.charAt(0).toUpperCase()}
							</AvatarFallback>
						</Avatar>
					) : (
						<div
							className={cn(
								'w-11 h-11 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-semibold text-sm shadow-md',
								getPlatformGradient(conversation.platform),
							)}
						>
							{conversation.username.charAt(0).toUpperCase()}
						</div>
					)}
					<span
						className={cn(
							'absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white shadow-sm',
							getAiTagColor(conversation.aiTag).dot,
						)}
					/>
				</div>
				<div className="flex-1 min-w-0">
					<div className="flex items-center justify-between gap-2 mb-0.5">
						<p className="font-semibold text-sm text-gray-900 truncate">
							{conversation.username}
						</p>
						<span className="text-xs text-gray-400 shrink-0">
							{conversation.timestamp}
						</span>
					</div>
					<p className="text-xs text-gray-500 line-clamp-1 mb-2">
						{conversation.message}
					</p>
					<div className="flex items-center gap-2 flex-wrap">
						<Badge
							variant="secondary"
							className={cn(
								tagColors.bg,
								tagColors.text,
								'border-0 text-[10px] px-2 py-0 font-medium rounded-full shadow-sm',
							)}
						>
							{getAiTagLabel(conversation.aiTag)}
						</Badge>
						<SocialIcon
							platform={conversation.platform}
							className="w-3.5 h-3.5 text-gray-400"
						/>
					</div>
				</div>
			</div>
		</div>
	)
}

function ChatBubble({ message }: { message: Message }) {
  return (
		<div
			className={cn(
				'flex',
				message.sender === 'user' ? 'justify-end' : 'justify-start',
			)}
		>
			<div
				className={cn(
					'max-w-[80%] px-4 py-3 rounded-2xl text-sm shadow-sm',
					message.sender === 'user'
						? 'bg-gradient-to-r from-[#1877F2] to-[#0d5bbd] text-white font-medium rounded-br-md'
						: 'bg-white border border-gray-100 text-gray-800 rounded-bl-md',
				)}
			>
				<p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
				<p
					className={cn(
						'text-[10px] mt-1.5 opacity-70',
						message.sender === 'user' ? 'text-white/70' : 'text-gray-400',
					)}
				>
					{message.timestamp}
				</p>
			</div>
		</div>
	)
}

function EmptyState() {
  return (
		<div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
			<div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#1877F2]/20 to-[#1877F2]/5 flex items-center justify-center mb-4 shadow-inner">
				<SparklesIcon className="w-10 h-10 text-[#1877F2]" />
			</div>
			<h3 className="font-bold text-lg text-gray-900 mb-2">
				Belum Ada Percakapan
			</h3>
			<p className="text-sm text-gray-500 max-w-xs leading-relaxed">
				Percakapan dari media sosial akan muncul di sini saat customers
				menghubungi Anda.
			</p>
		</div>
	)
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
        const formattedConversations: Conversation[] = leads.map((lead: Lead) => ({
          id: lead.id,
          username: lead.clientName || lead.authorName || lead.authorUsername || lead.extractedData?.name || lead.extractedData?.email?.split('@')[0] || 'Unknown',
          platform: lead.platform,
          message: lead.message || 'No message',
          timestamp: lead.createdAt ? new Date(lead.createdAt).toLocaleDateString('id-ID', { minute: '2-digit', hour: '2-digit' }) : 'Baru',
          aiTag: lead.intent || lead.status || 'new',
          isPurchaseIntent: lead.intent === 'high_interest' || lead.intent === 'price_request',
          messages: lead.interactions?.filter(i => i.type === 'reply').map(i => ({
            id: i.id,
            sender: 'customer' as const,
            content: i.content || '',
            timestamp: new Date(i.createdAt).toLocaleDateString('id-ID', { minute: '2-digit', hour: '2-digit' }),
          })) || [],
          status: lead.status,
          lead,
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
					<div className="flex flex-col items-center gap-4">
						<div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1877F2] to-[#0d5bbd] flex items-center justify-center shadow-lg shadow-[#1877F2]/20">
							<div className="animate-spin rounded-full h-6 w-6 border-2 border-gray-900 border-t-transparent"></div>
						</div>
						<p className="text-sm text-gray-500">Memuat percakapan...</p>
					</div>
				</div>
			</main>
		)
  }

  return (
		<main className="p-4 lg:p-6 h-[calc(100vh-64px)]">
			<div className="mb-4 lg:mb-6 flex items-center gap-3">
				<div>
					<h1 className="text-2xl font-bold text-gray-900">
						Kotak Masuk Sosial
					</h1>
					<p className="text-sm text-gray-500 mt-0.5">
						Manajemen percakapan berbasis AI
					</p>
				</div>
			</div>

			<div className="flex gap-4 lg:gap-6 h-[calc(100vh-180px)]">
				<div
					className={cn(
						'w-full md:w-80 flex-shrink-0 flex flex-col overflow-hidden rounded-2xl shadow-lg shadow-gray-200/50 bg-white',
						showChatOnMobile ? 'hidden lg:flex' : 'flex',
					)}
				>
					<div className="p-3 border-b border-gray-100 bg-gray-50/50">
						<div className="relative">
							<SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
							<Input
								type="text"
								placeholder="Cari percakapan..."
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								className="pl-9 bg-white border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-[#1877F2]/20 focus:border-[#1877F2]"
							/>
						</div>
					</div>
					<ScrollArea className="flex-1">
						{filteredConversations.length === 0 ? (
							<div className="p-4 text-center text-sm text-gray-400">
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
				</div>

				<div
					className={cn(
						'flex-1 flex flex-col overflow-hidden rounded-2xl shadow-lg shadow-gray-200/50 bg-white',
						showChatOnMobile ? 'flex' : 'hidden lg:flex',
					)}
				>
					{!selectedConversation ? (
						<EmptyState />
					) : (
						<>
							<div className="p-4 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
								<div className="flex items-center justify-between">
									<div className="flex items-center gap-3">
										<Button
											variant="ghost"
											size="icon"
											onClick={handleBackToList}
											className="lg:hidden hover:bg-gray-100"
										>
											<ArrowLeftIcon className="w-4 h-4" />
										</Button>
										{selectedConversation.lead.authorAvatar ? (
											<Avatar className="w-10 h-10 shadow-md">
												<AvatarImage
													src={selectedConversation.lead.authorAvatar}
													alt={selectedConversation.username}
												/>
												<AvatarFallback
													className={cn(
														'bg-gradient-to-br text-white font-semibold',
														selectedConversation.platform === 'instagram' &&
															'from-purple-500 via-pink-500 to-orange-500',
														selectedConversation.platform === 'whatsapp' &&
															'from-green-400 to-green-600',
														selectedConversation.platform === 'twitter' &&
															'from-blue-400 to-blue-600',
													)}
												>
													{selectedConversation.username
														.charAt(0)
														.toUpperCase()}
												</AvatarFallback>
											</Avatar>
										) : (
											<div
												className={cn(
													'w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-semibold shadow-md',
													selectedConversation.platform === 'instagram' &&
														'from-purple-500 via-pink-500 to-orange-500',
													selectedConversation.platform === 'whatsapp' &&
														'from-green-400 to-green-600',
													selectedConversation.platform === 'twitter' &&
														'from-blue-400 to-blue-600',
												)}
											>
												{selectedConversation.username.charAt(0).toUpperCase()}
											</div>
										)}
										<div>
											<p className="font-semibold text-sm text-gray-900">
												{selectedConversation.username}
											</p>
											<p className="text-xs text-gray-500">
												{platformLabels[selectedConversation.platform]}
											</p>
										</div>
									</div>
									<Badge
										variant="secondary"
										className={cn(
											selectedTagColors.bg,
											selectedTagColors.text,
											'border-0 text-xs font-medium rounded-full shadow-sm',
										)}
									>
										{getAiTagLabel(selectedConversation.aiTag)}
									</Badge>
								</div>
							</div>

							<ScrollArea className="flex-1 p-4 bg-gray-50/30">
								<div className="space-y-3">
									{messages.length === 0 ? (
										<div className="text-center py-8">
											<p className="text-sm text-gray-400">
												Mulai percakapan dengan customer
											</p>
										</div>
									) : (
										messages.map((message) => (
											<ChatBubble key={message.id} message={message} />
										))
									)}
								</div>
							</ScrollArea>

							{selectedConversation.isPurchaseIntent && !invoiceSent && (
								<div className="px-4 py-3 border-t border-gray-100 bg-gradient-to-r from-amber-50 to-orange-50 flex items-center justify-between gap-3">
									<div className="flex items-center gap-2">
										<div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
											<SparklesIcon className="w-4 h-4 text-amber-600" />
										</div>
										<span className="text-sm font-semibold text-gray-900">
											Minat Pembelian Terdeteksi
										</span>
									</div>
									<Button
										size="sm"
										onClick={handleApproveInvoice}
										className="bg-gradient-to-r from-[#1877F2] to-[#0d5bbd] text-white font-semibold hover:shadow-lg hover:shadow-[#1877F2]/25 transition-all"
									>
										Tinjau Invoice
									</Button>
								</div>
							)}

							{invoiceSent && (
								<div className="px-4 py-3 border-t border-gray-100 bg-gradient-to-r from-emerald-50 to-green-50 flex items-center gap-2">
									<div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
										<SparklesIcon className="w-4 h-4 text-emerald-600" />
									</div>
									<div>
										<span className="text-sm font-semibold text-emerald-700">
											Invoice Terkirim
										</span>
										<span className="text-xs text-gray-500 ml-2">
											Menunggu pembayaran
										</span>
									</div>
								</div>
							)}

							<div className="p-4 border-t border-gray-100 bg-white">
								<div className="flex items-center gap-2">
									<Input
										type="text"
										value={messageInput}
										onChange={(e) => setMessageInput(e.target.value)}
										onKeyDown={handleKeyPress}
										placeholder="Ketik pesan..."
										className="flex-1 bg-gray-50 border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-[#1877F2]/20 focus:border-[#1877F2]"
									/>
									<Button
										onClick={handleSendMessage}
										size="icon"
										className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#1877F2] to-[#0d5bbd] text-white hover:shadow-lg hover:shadow-[#1877F2]/25 transition-all"
									>
										<SendIcon className="w-4 h-4" />
									</Button>
								</div>
							</div>
						</>
					)}
				</div>
			</div>
		</main>
	)
}
