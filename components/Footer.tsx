'use client';

import Link from 'next/link';

interface FooterProps {
  variant?: 'full' | 'minimal';
}

export default function Footer({ variant = 'full' }: FooterProps): React.JSX.Element {
  if (variant === 'minimal') {
    return (
      <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Chatnota. Semua hak dilindungi.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-sm text-gray-500 hover:text-[#0f0f0f]"
            >
              Kebijakan Privasi
            </Link>
            <Link
              href="/terms"
              className="text-sm text-gray-500 hover:text-[#0f0f0f]"
            >
              Ketentuan Layanan
            </Link>
          </div>
        </div>
      </footer>
    );
  }

  return (
		<footer className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
			<div className="max-w-7xl mx-auto">
				<div className="grid md:grid-cols-4 gap-8 mb-8">
					<div>
						<div className="flex items-center gap-2 mb-4">
							<svg width="120" height="40" viewBox="0 0 120 40" fill="none">
								<text
									x="0"
									y="28"
									fill="#0C2340"
									fontFamily="sans-serif"
									fontSize="20"
									fontWeight="bold"
								>
									Chatnota
								</text>
							</svg>
						</div>
						<p className="text-gray-500">
							Platform social commerce berbasis AI untuk bisnis modern.
						</p>
					</div>

					<div>
						<h4 className="font-semibold text-[#0f0f0f] mb-4">Produk</h4>
						<ul className="space-y-2">
							<li>
								<a
									href="#features"
									className="text-gray-500 hover:text-[#0f0f0f]"
								>
									Fitur
								</a>
							</li>
							<li>
								<a
									href="#pricing"
									className="text-gray-500 hover:text-[#0f0f0f]"
								>
									Harga
								</a>
							</li>
							<li>
								<a href="#" className="text-gray-500 hover:text-[#0f0f0f]">
									Integrasi
								</a>
							</li>
						</ul>
					</div>

					<div>
						<h4 className="font-semibold text-[#0f0f0f] mb-4">Perusahaan</h4>
						<ul className="space-y-2">
							<li>
								<a href="#about" className="text-gray-500 hover:text-[#0f0f0f]">
									Tentang
								</a>
							</li>
							<li>
								<a href="#" className="text-gray-500 hover:text-[#0f0f0f]">
									Blog
								</a>
							</li>
							<li>
								<a href="#" className="text-gray-500 hover:text-[#0f0f0f]">
									Karir
								</a>
							</li>
						</ul>
					</div>

					<div>
						<h4 className="font-semibold text-[#0f0f0f] mb-4">Legal</h4>
						<ul className="space-y-2">
							<li>
								<Link
									href="/privacy"
									className="text-gray-500 hover:text-[#0f0f0f]"
								>
									Kebijakan Privasi
								</Link>
							</li>
							<li>
								<Link
									href="/terms"
									className="text-gray-500 hover:text-[#0f0f0f]"
								>
									Ketentuan Layanan
								</Link>
							</li>
						</ul>
					</div>
				</div>

				<div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
					<p className="text-gray-500 text-sm">
						© 2026 Chatnota. Semua hak dilindungi.
					</p>
				</div>
			</div>
		</footer>
	)
}
