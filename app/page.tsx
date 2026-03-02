'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    title: 'Deteksi Lead Cerdas',
    description: 'AI kami secara otomatis mengidentifikasi calon pelanggan potensial dari interaksi dan percakapan media sosial Anda.'
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'Invoice Otomatis',
    description: 'Buat invoice profesional secara instan. Kirim langsung ke klien hanya dengan satu klik.'
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    title: 'Analytics Real-time',
    description: 'Lacak penjualan, pendapatan, dan keterlibatan pelanggan dengan dashboard analytics terperinci.'
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Manajemen Klien',
    description: 'Kelola semua klien Anda di satu tempat. Lacak riwayat komunikasi dan status pembayaran.'
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Responsif Seluler',
    description: 'Akses dashboard Anda dari perangkat apa pun. Berfungsi dengan mulus di desktop, tablet, dan seluler.'
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Aman & Terjamin',
    description: 'Data Anda terenkripsi dan aman. Kami mengikuti praktik terbaik industri untuk perlindungan data.'
  }
];

const pricingPlans = [
  {
    name: 'Starter',
    price: '0',
    description: 'Sempurna untuk freelancer dan bisnis kecil',
    features: [
      ' hingga 10 klien',
      '5 invoice per bulan',
      'Analytics dasar',
      'Dukungan email'
    ],
    cta: 'Mulai Sekarang',
    popular: false
  },
  {
    name: 'Professional',
    price: '29',
    description: 'Terbaik untuk bisnis yang berkembang',
    features: [
      'Klien tak terbatas',
      'Invoice tak terbatas',
      'Analytics lanjutan',
      'Dukungan prioritas',
      'Branding kustom',
      'Akses API'
    ],
    cta: 'Mulai Gratis 14 Hari',
    popular: true
  },
  {
    name: 'Enterprise',
    price: '99',
    description: 'Untuk organisasi besar',
    features: [
      'Semua yang ada di Professional',
      'Manajer akun khusus',
      'Integrasi kustom',
      'Jaminan SLA',
      'Keamanan lanjutan',
      'Opsi on-premise'
    ],
    cta: 'Hubungi Sales',
    popular: false
  }
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#00FFCC] rounded-lg flex items-center justify-center">
                <span className="text-[#0f0f0f] font-bold text-lg">Φ</span>
              </div>
              <span className="text-xl font-bold text-[#0f0f0f]">Bright Flow</span>
            </div>
            
            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-600 hover:text-[#0f0f0f] transition-colors">Fitur</a>
              <a href="#pricing" className="text-gray-600 hover:text-[#0f0f0f] transition-colors">Harga</a>
              <a href="#about" className="text-gray-600 hover:text-[#0f0f0f] transition-colors">Tentang</a>
            </nav>

            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost" className="text-[#0f0f0f] hover:text-[#00FFCC]">
                  Masuk
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-[#00FFCC] text-[#0f0f0f] hover:bg-[#00e6b8] font-semibold">
                  Daftar Gratis
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-[#0f0f0f] mb-6 leading-tight">
              Platform Social Commerce{' '}
              <span className="text-[#00FFCC]">Powered AI</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10">
              Identifikasi lead secara otomatis dari media sosial, hasilkan invoice, dan lacak pendapatan Anda — semua dalam satu platform yang powerful.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button className="w-full sm:w-auto px-8 py-4 bg-[#00FFCC] text-[#0f0f0f] hover:bg-[#00e6b8] font-bold text-lg rounded-xl">
                  Mulai Gratis 14 Hari
                </Button>
              </Link>
              <Link href="#features">
                <Button variant="outline" className="w-full sm:w-auto px-8 py-4 border-2 border-gray-200 text-[#0f0f0f] hover:border-[#00FFCC] hover:text-[#00FFCC] font-semibold text-lg rounded-xl">
                  Pelajari Lebih Lanjut
                </Button>
              </Link>
            </div>
            <p className="mt-6 text-gray-500">
              Tanpa kartu kredit • Gratis 14 hari • Batalkan kapan saja
            </p>
          </div>

          {/* Hero Image */}
          <div className="mt-16 relative">
            <div className="bg-gradient-to-r from-gray-100 to-gray-50 rounded-2xl p-2">
              <div className="bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden">
                <div className="bg-gray-50 border-b border-gray-100 px-4 py-3 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="p-8">
                  <div className="grid grid-cols-3 gap-6">
                    <div className="col-span-2 space-y-4">
                      <div className="h-4 bg-gray-100 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-100 rounded w-1/2"></div>
                      <div className="h-32 bg-gradient-to-r from-[#00FFCC]/10 to-[#00FFCC]/5 rounded-lg border border-[#00FFCC]/20"></div>
                    </div>
                    <div className="space-y-4">
                      <div className="h-20 bg-gray-100 rounded-lg"></div>
                      <div className="h-20 bg-gray-100 rounded-lg"></div>
                      <div className="h-20 bg-gray-100 rounded-lg"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0f0f0f] mb-4">
              Semuanya yang Anda butuhkan untuk Mengembangkan Bisnis
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Fitur powerful yang dirancang untuk membantu Anda mengotomatiskan alur kerja dan fokus pada hal yang paling penting.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="p-8 rounded-2xl border border-gray-100 hover:border-[#00FFCC]/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 bg-[#00FFCC]/10 rounded-xl flex items-center justify-center text-[#00FFCC] mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0f0f0f] mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Info Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#0f0f0f] mb-6">
                Sederhanakan Bisnis Anda dengan AI
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-[#0f0f0f] mb-2">
                    Deteksi Lead Cerdas
                  </h3>
                  <p className="text-gray-600">
                    AI kami menganalisis interaksi media sosial Anda untuk secara otomatis mengidentifikasi dan mengkualifikasi calon pelanggan, menghemat waktu riset manual Anda.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#0f0f0f] mb-2">
                    Invoice Tanpa Ribet
                  </h3>
                  <p className="text-gray-600">
                    Buat invoice profesional dalam hitungan detik. Kirim langsung ke klien melalui email dan lacak status pembayaran secara real-time.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#0f0f0f] mb-2">
                    Wawasan yang Dapat Ditindaklanjuti
                  </h3>
                  <p className="text-gray-600">
                    Buat keputusan berbasis data dengan analytics komprehensif tentang penjualan, pendapatan, dan perilaku pelanggan Anda.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-[#00FFCC]/20 to-[#00FFCC]/5 rounded-2xl p-8">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm font-medium text-gray-500">Total Pendapatan</span>
                    <span className="text-2xl font-bold text-[#00FFCC]">+24.5%</span>
                  </div>
                  <div className="h-32 flex items-end gap-2">
                    {[40, 65, 45, 80, 55, 90, 75, 85, 70, 95, 80, 100].map((height, i) => (
                      <div 
                        key={i}
                        className="flex-1 bg-[#00FFCC] rounded-t-sm"
                        style={{ height: `${height}%` }}
                      ></div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-4 text-xs text-gray-400">
                    <span>Jan</span>
                    <span>Dec</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0f0f0f] mb-4">
              Harga Sederhana dan Transparan
            </h2>
            <p className="text-xl text-gray-600">
              Pilih paket yang sesuai dengan kebutuhan bisnis Anda
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div 
                key={index}
                className={`relative p-8 rounded-2xl border ${
                  plan.popular 
                    ? 'border-[#00FFCC] bg-[#0f0f0f]' 
                    : 'border-gray-200 bg-white'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#00FFCC] text-[#0f0f0f] text-sm font-bold rounded-full">
                    Paling Populer
                  </div>
                )}
                <h3 className={`text-xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-[#0f0f0f]'}`}>
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className={`text-4xl font-bold ${plan.popular ? 'text-white' : 'text-[#0f0f0f]'}`}>
                    ${plan.price}
                  </span>
                  <span className={plan.popular ? 'text-gray-400' : 'text-gray-500'}>
                    /bulan
                  </span>
                </div>
                <p className={`mb-6 ${plan.popular ? 'text-gray-400' : 'text-gray-500'}`}>
                  {plan.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <svg className={`w-5 h-5 ${plan.popular ? 'text-[#00FFCC]' : 'text-[#00FFCC]'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={plan.popular ? 'text-gray-300' : 'text-gray-600'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link href="/register">
                  <Button 
                    className={`w-full py-3 font-bold rounded-xl ${
                      plan.popular
                        ? 'bg-[#00FFCC] text-[#0f0f0f] hover:bg-[#00e6b8]'
                        : 'bg-[#0f0f0f] text-white hover:bg-gray-800'
                    }`}
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0f0f0f]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Siap Mengubah Bisnis Anda?
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            Bergabunglah dengan ribuan bisnis yang sudah menggunakan Bright Flow untuk mengembangkan pendapatan mereka.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
              <Button className="px-8 py-4 bg-[#00FFCC] text-[#0f0f0f] hover:bg-[#00e6b8] font-bold text-lg rounded-xl">
                Mulai Gratis Sekarang
              </Button>
            </Link>
            <Link href="/login">
              <Button 
                variant="outline" 
                className="px-8 py-4 border-2 border-gray-600 text-white hover:border-[#00FFCC] hover:text-[#00FFCC] font-semibold text-lg rounded-xl"
              >
                Masuk
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-[#00FFCC] rounded-lg flex items-center justify-center">
                  <span className="text-[#0f0f0f] font-bold text-lg">Φ</span>
                </div>
                <span className="text-xl font-bold text-[#0f0f0f]">Bright Flow</span>
              </div>
              <p className="text-gray-500">
                Platform social commerce berbasis AI untuk bisnis modern.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-[#0f0f0f] mb-4">Produk</h4>
              <ul className="space-y-2">
                <li><a href="#features" className="text-gray-500 hover:text-[#0f0f0f]">Fitur</a></li>
                <li><a href="#pricing" className="text-gray-500 hover:text-[#0f0f0f]">Harga</a></li>
                <li><a href="#" className="text-gray-500 hover:text-[#0f0f0f]">Integrasi</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-[#0f0f0f] mb-4">Perusahaan</h4>
              <ul className="space-y-2">
                <li><a href="#about" className="text-gray-500 hover:text-[#0f0f0f]">Tentang</a></li>
                <li><a href="#" className="text-gray-500 hover:text-[#0f0f0f]">Blog</a></li>
                <li><a href="#" className="text-gray-500 hover:text-[#0f0f0f]">Karir</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-[#0f0f0f] mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><Link href="/privacy" className="text-gray-500 hover:text-[#0f0f0f]">Kebijakan Privasi</Link></li>
                <li><Link href="/terms" className="text-gray-500 hover:text-[#0f0f0f]">Ketentuan Layanan</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © 2026 Bright Flow. Semua hak dilindungi.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-[#0f0f0f]">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-[#0f0f0f]">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-[#0f0f0f]">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
