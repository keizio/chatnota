'use client';

import React from 'react';
import {
	LineChart,
	Line,
	AreaChart,
	Area,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
	PieChart,
	Pie,
	Cell,
	BarChart,
	Bar,
} from 'recharts'
import {
	DollarSign,
	Users,
	FileText,
	Activity,
	ArrowUpRight,
	ArrowDownRight,
} from 'lucide-react'
import { SocialIcon, getPlatformColor, getPlatformLabel } from '@/components/icons/SocialIcons';

interface SocialLead {
  id: string;
  platform: 'instagram' | 'whatsapp' | 'twitter';
  author: string;
  message: string;
  timestamp: string;
  intent: string;
}

const socialLeads: SocialLead[] = [
  {
    id: '1',
    platform: 'instagram',
    author: 'Sarah Chen',
    message: 'Produk Anda terlihat sempurna untuk kebutuhan startup kami',
    timestamp: '2 menit lalu',
    intent: 'Minat tinggi',
  },
  {
    id: '2',
    platform: 'whatsapp',
    author: 'Marcus Rodriguez',
    message: 'Berapa biaya untuk kontrak 3 bulan?',
    timestamp: '15 menit lalu',
    intent: 'Permintaan harga',
  },
  {
    id: '3',
    platform: 'twitter',
    author: 'Alex Kumar',
    message: '@company solusi Anda akan menyelesaikan masalah alur kerja kami',
    timestamp: '47 menit lalu',
    intent: 'Cocok dengan masalah',
  },
  {
    id: '4',
    platform: 'instagram',
    author: 'Jordan Blake',
    message: 'Apakah ini tersedia untuk penggunaan enterprise?',
    timestamp: '1 jam lalu',
    intent: 'Permintaan enterprise',
  },
];

const revenueData = [
	{ month: 'Jan', revenue: 4200, invoices: 12 },
	{ month: 'Feb', revenue: 5800, invoices: 18 },
	{ month: 'Mar', revenue: 4900, invoices: 15 },
	{ month: 'Apr', revenue: 7200, invoices: 22 },
	{ month: 'May', revenue: 8100, invoices: 28 },
	{ month: 'Jun', revenue: 9500, invoices: 32 },
	{ month: 'Jul', revenue: 12450, invoices: 38 },
]

const leadSourceData = [
	{ name: 'Instagram', value: 42, color: '#E1306C' },
	{ name: 'WhatsApp', value: 35, color: '#25D366' },
	{ name: 'Twitter', value: 23, color: '#1DA1F2' },
]

const monthlyLeadsData = [
	{ month: 'Jan', leads: 24, converted: 8 },
	{ month: 'Feb', leads: 32, converted: 12 },
	{ month: 'Mar', leads: 28, converted: 10 },
	{ month: 'Apr', leads: 45, converted: 18 },
	{ month: 'May', leads: 52, converted: 22 },
	{ month: 'Jun', leads: 61, converted: 28 },
	{ month: 'Jul', leads: 58, converted: 25 },
]

export default function Dashboard() {

  const stats = [
		{
			title: 'Total Pendapatan',
			value: '$52,150',
			change: '+12.5%',
			trend: 'up',
			icon: <DollarSign className="w-5 h-5" />,
			color: 'text-emerald-600',
			bgColor: 'bg-emerald-50',
		},
		{
			title: 'Lead Aktif',
			value: '58',
			change: '+23%',
			trend: 'up',
			icon: <Users className="w-5 h-5" />,
			color: 'text-violet-600',
			bgColor: 'bg-violet-50',
		},
		{
			title: 'Invoice Terkirim',
			value: '165',
			change: '+8.2%',
			trend: 'up',
			icon: <FileText className="w-5 h-5" />,
			color: 'text-amber-600',
			bgColor: 'bg-amber-50',
		},
		{
			title: 'Tingkat Konversi',
			value: '42%',
			change: '-2.1%',
			trend: 'down',
			icon: <Activity className="w-5 h-5" />,
			color: 'text-rose-600',
			bgColor: 'bg-rose-50',
		},
	]

	const CustomTooltip = ({ active, payload, label }: any) => {
		if (active && payload && payload.length) {
			return (
				<div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100">
					<p className="font-semibold text-gray-900 mb-2">{label}</p>
					{payload.map((entry: any, index: number) => (
						<p key={index} className="text-sm" style={{ color: entry.color }}>
							{entry.name}:{' '}
							{entry.name === 'revenue'
								? `$${entry.value.toLocaleString()}`
								: entry.value}
						</p>
					))}
				</div>
			)
		}
		return null
	}

  return (
		<div className="min-h-screen bg-[#fafafa] relative">
			{/* Main Content */}
			<main className="p-8 relative z-10">
				{/* Greeting Section */}
				<div className="mb-8">
					<h1 className="text-4xl font-bold text-[#0f0f0f] mb-2">
						Asisten Bisnis AI
					</h1>
					<p className="text-sm text-gray-500">
						Identifikasi lead cerdas dan manajemen invoice berbasis AI
					</p>
				</div>

				{/* Stats Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
					{stats.map((stat, index) => (
						<div
							key={stat.title}
							className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group"
							style={{ animationDelay: `${index * 100}ms` }}
						>
							<div className="flex items-start justify-between mb-4">
								<div
									className={`p-3 rounded-xl ${stat.bgColor} ${stat.color} group-hover:scale-110 transition-transform duration-300`}
								>
									{stat.icon}
								</div>
								<div
									className={`flex items-center gap-1 text-sm font-semibold ${
										stat.trend === 'up' ? 'text-emerald-600' : 'text-rose-600'
									}`}
								>
									{stat.trend === 'up' ? (
										<ArrowUpRight className="w-4 h-4" />
									) : (
										<ArrowDownRight className="w-4 h-4" />
									)}
									{stat.change}
								</div>
							</div>
							<p className="text-3xl font-bold text-[#0f0f0f] mb-1">
								{stat.value}
							</p>
							<p className="text-sm text-gray-500">{stat.title}</p>
						</div>
					))}
				</div>

				{/* Charts Row */}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
					{/* Revenue Chart */}
					<div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
						<div className="flex items-center justify-between mb-6">
							<div>
								<h3 className="text-lg font-bold text-[#0f0f0f]">
									Ringkasan Pendapatan
								</h3>
								<p className="text-sm text-gray-500">Tren pendapatan bulanan</p>
							</div>
							<div className="flex items-center gap-2">
								<span className="flex items-center gap-2 text-sm text-gray-500">
									<span className="w-3 h-3 rounded-full bg-[#00E6B8]"></span>
									Pendapatan
								</span>
							</div>
						</div>
						<div className="h-72">
							<ResponsiveContainer width="100%" height="100%">
								<AreaChart
									data={revenueData}
									margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
								>
									<defs>
										<linearGradient
											id="colorRevenue"
											x1="0"
											y1="0"
											x2="0"
											y2="1"
										>
											<stop offset="5%" stopColor="#00FFCC" stopOpacity={0.3} />
											<stop offset="95%" stopColor="#00FFCC" stopOpacity={0} />
										</linearGradient>
									</defs>
									<CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
									<XAxis
										dataKey="month"
										axisLine={false}
										tickLine={false}
										tick={{ fill: '#9CA3AF', fontSize: 12 }}
									/>
									<YAxis
										axisLine={false}
										tickLine={false}
										tick={{ fill: '#9CA3AF', fontSize: 12 }}
										tickFormatter={(value) => `$${value / 1000}k`}
									/>
									<Tooltip content={<CustomTooltip />} />
									<Area
										type="monotone"
										dataKey="revenue"
										stroke="#00FFCC"
										strokeWidth={3}
										fillOpacity={1}
										fill="url(#colorRevenue)"
									/>
								</AreaChart>
							</ResponsiveContainer>
						</div>
					</div>

					{/* Lead Sources Pie Chart */}
					<div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
						<div className="mb-6">
							<h3 className="text-lg font-bold text-[#0f0f0f]">Sumber Lead</h3>
							<p className="text-sm text-gray-500">Distribusi berdasarkan platform</p>
						</div>
						<div className="h-48">
							<ResponsiveContainer width="100%" height="100%">
								<PieChart>
									<Pie
										data={leadSourceData}
										cx="50%"
										cy="50%"
										innerRadius={50}
										outerRadius={70}
										paddingAngle={5}
										dataKey="value"
									>
										{leadSourceData.map((entry, index) => (
											<Cell key={`cell-${index}`} fill={entry.color} />
										))}
									</Pie>
									<Tooltip />
								</PieChart>
							</ResponsiveContainer>
						</div>
						<div className="space-y-3 mt-4">
							{leadSourceData.map((source) => (
								<div
									key={source.name}
									className="flex items-center justify-between"
								>
									<div className="flex items-center gap-2">
										<span
											className="w-3 h-3 rounded-full"
											style={{ backgroundColor: source.color }}
										></span>
										<span className="text-sm text-gray-600">{source.name}</span>
									</div>
									<span className="text-sm font-semibold text-[#0f0f0f]">
										{source.value}%
									</span>
								</div>
							))}
						</div>
					</div>
				</div>

				{/* Second Charts Row */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
					{/* Bar Chart - Leads & Conversions */}
					<div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
						<div className="flex items-center justify-between mb-6">
							<div>
								<h3 className="text-lg font-bold text-[#0f0f0f]">
									Pipeline Lead
								</h3>
								<p className="text-sm text-gray-500">Lead vs Konversi</p>
							</div>
						</div>
						<div className="h-64">
							<ResponsiveContainer width="100%" height="100%">
								<BarChart
									data={monthlyLeadsData}
									margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
								>
									<CartesianGrid
										strokeDasharray="3 3"
										stroke="#f0f0f0"
										vertical={false}
									/>
									<XAxis
										dataKey="month"
										axisLine={false}
										tickLine={false}
										tick={{ fill: '#9CA3AF', fontSize: 12 }}
									/>
									<YAxis
										axisLine={false}
										tickLine={false}
										tick={{ fill: '#9CA3AF', fontSize: 12 }}
									/>
									<Tooltip content={<CustomTooltip />} />
									<Bar
										dataKey="leads"
										name="Leads"
										fill="#8B5CF6"
										radius={[4, 4, 0, 0]}
									/>
									<Bar
										dataKey="converted"
										name="Converted"
										fill="#00FFCC"
										radius={[4, 4, 0, 0]}
									/>
								</BarChart>
							</ResponsiveContainer>
						</div>
					</div>

					{/* Line Chart - Invoice Trend */}
					<div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
						<div className="flex items-center justify-between mb-6">
							<div>
								<h3 className="text-lg font-bold text-[#0f0f0f]">
									Tren Invoice
								</h3>
								<p className="text-sm text-gray-500">Jumlah invoice bulanan</p>
							</div>
						</div>
						<div className="h-64">
							<ResponsiveContainer width="100%" height="100%">
								<LineChart
									data={revenueData}
									margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
								>
									<CartesianGrid
										strokeDasharray="3 3"
										stroke="#f0f0f0"
										vertical={false}
									/>
									<XAxis
										dataKey="month"
										axisLine={false}
										tickLine={false}
										tick={{ fill: '#9CA3AF', fontSize: 12 }}
									/>
									<YAxis
										axisLine={false}
										tickLine={false}
										tick={{ fill: '#9CA3AF', fontSize: 12 }}
									/>
									<Tooltip content={<CustomTooltip />} />
									<Line
										type="monotone"
										dataKey="invoices"
										stroke="#F59E0B"
										strokeWidth={3}
										dot={{ fill: '#F59E0B', strokeWidth: 2, r: 4 }}
										activeDot={{ r: 6, fill: '#F59E0B' }}
									/>
								</LineChart>
							</ResponsiveContainer>
						</div>
					</div>
				</div>

				{/* Status Matrix */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
					{/* Awaiting Payment Card */}
					<div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
						<div className="flex items-start justify-between mb-4">
							<div>
								<p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
									Menunggu Pembayaran
								</p>
								<p className="text-4xl font-bold text-[#0f0f0f]">$12,450</p>
							</div>
							<div className="w-3 h-3 rounded-full bg-[#00E6B8]"></div>
						</div>
						<p className="text-xs text-gray-400">
							3 invoice tertunda · Pembayaran terakhir 5 hari lalu
						</p>
					</div>

					{/* Draft Invoices Card */}
					<div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
						<div className="flex items-start justify-between mb-4">
							<div>
								<p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
									Invoice Draft
								</p>
								<p className="text-4xl font-bold text-[#0f0f0f]">8</p>
							</div>
							<div className="w-3 h-3 rounded-full bg-gray-200"></div>
						</div>
						<p className="text-xs text-gray-400">
							Siap dikirim · Total nilai: $18,200
						</p>
					</div>
				</div>

				{/* Social Intent Pipeline */}
				<div>
					<div className="mb-6">
						<h2 className="text-2xl font-bold text-[#0f0f0f] mb-1">
							Pipeline Intent Sosial
						</h2>
						<p className="text-sm text-gray-500">
							DM sosial terbaru yang diidentifikasi sebagai lead penjualan
						</p>
					</div>

					{/* Lead Items */}
					<div className="space-y-3">
						{socialLeads.map((lead) => (
							<div
								key={lead.id}
								className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm flex items-center justify-between group hover:border-[#00E6B8] hover:shadow-md transition-all duration-200"
							>
								{/* Left Section - Platform & Lead Info */}
								<div className="flex items-start gap-4 flex-1">
									{/* Platform Icon */}
									<div
										className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${getPlatformColor(lead.platform)}`}
									>
										<SocialIcon platform={lead.platform} className="w-5 h-5" />
									</div>

									{/* Lead Details */}
									<div className="flex-1 min-w-0">
										<div className="flex items-center gap-2 mb-1">
											<p className="font-bold text-sm text-[#0f0f0f]">
												{lead.author}
											</p>
											<span className="text-xs text-gray-400">
												@{getPlatformLabel(lead.platform)}
											</span>
										</div>
										<p className="text-sm text-gray-500 mb-2 truncate">
											{lead.message}
										</p>
										<div className="flex items-center gap-3">
											<span className="text-xs font-semibold text-[#00E6B8] uppercase tracking-wider bg-[#0f0f0f] px-2 py-1 rounded">
												{lead.intent}
											</span>
											<span className="text-xs text-gray-400">
												{lead.timestamp}
											</span>
										</div>
									</div>
								</div>

								{/* Action Button */}
								<button className="flex-shrink-0 ml-4 whitespace-nowrap px-6 py-3 bg-[#00E6B8] text-[#0f0f0f] font-bold rounded-lg hover:bg-[#00e6b8] transition-colors">
									Buat Invoice
								</button>
							</div>
						))}
					</div>
				</div>
			</main>

			{/* Floating Action Button */}
			<button
				className="fixed bottom-8 right-8 w-16 h-16 rounded-2xl bg-[#00E6B8] text-[#0f0f0f] font-bold text-3xl flex items-center justify-center hover:bg-[#00e6b8] transition-all duration-200 active:scale-95 shadow-xl z-50"
				aria-label="Create new invoice"
			>
				+
			</button>
		</div>
	)
}
