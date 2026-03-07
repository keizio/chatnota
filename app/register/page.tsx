'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import {
  AuthCard,
  AuthBranding,
  AuthFormContainer,
  AuthForm,
} from '@/components/ui/auth-card';
import Logo from '@/components/icons/Logo'
import { useAuth } from '@/hooks/useAuth';
import { ApiError } from '@/lib/api';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const nameParts = name.trim().split(' ');
      const firstName = nameParts[0];
      const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : undefined;
      
      await register(email, password, firstName, lastName);
      router.push('/user');
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message || 'Registration failed. Please try again.');
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
		<AuthCard>
			<AuthBranding>
				<div>
					<Logo width={240} height={120} color="#FFFFFF" bgColor="#0C2340" />
					<p className="text-gray-400 text-lg max-w-md">
						Platform social commerce berbasis AI yang membantu Anda
						mengidentifikasi lead dan mengelola invoice dengan mudah.
					</p>
				</div>

				<div className="space-y-4">
					<div className="flex items-center gap-3 text-gray-400">
						<div className="w-8 h-8 rounded-full bg-[#1a1a1a] flex items-center justify-center">
							<svg
								className="w-4 h-4"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
							>
								<path d="M5 13l4 4L19 7" />
							</svg>
						</div>
						<span>Deteksi lead cerdas</span>
					</div>
					<div className="flex items-center gap-3 text-gray-400">
						<div className="w-8 h-8 rounded-full bg-[#1a1a1a] flex items-center justify-center">
							<svg
								className="w-4 h-4"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
							>
								<path d="M5 13l4 4L19 7" />
							</svg>
						</div>
						<span>Generasi invoice otomatis</span>
					</div>
					<div className="flex items-center gap-3 text-gray-400">
						<div className="w-8 h-8 rounded-full bg-[#1a1a1a] flex items-center justify-center">
							<svg
								className="w-4 h-4"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
							>
								<path d="M5 13l4 4L19 7" />
							</svg>
						</div>
						<span>Analytics real-time</span>
					</div>
				</div>
			</AuthBranding>

			<AuthFormContainer>
				<div className="w-full max-w-md">
					<div className="lg:hidden mb-8">
						<Logo width={240} height={120} color="#FFFFFF" bgColor="#0C2340" />
					</div>

					<div className="mb-8">
						<h2 className="text-2xl font-bold text-[#0f0f0f] mb-2">
							Buat akun
						</h2>
						<p className="text-gray-500">Mulai gratis 14 hari</p>
					</div>

					<AuthForm onSubmit={handleSubmit}>
						<div>
							<label className="block text-sm font-semibold text-[#0f0f0f] mb-2">
								Nama Lengkap
							</label>
							<Input
								type="text"
								value={name}
								onChange={(e) => setName(e.target.value)}
								className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-[#0f0f0f] font-medium focus:outline-none focus:border-[#00E6B8] focus:ring-2 focus:ring-[#00E6B8]/20 transition-all"
								placeholder="John Doe"
								required
							/>
						</div>

						<div>
							<label className="block text-sm font-semibold text-[#0f0f0f] mb-2">
								Email
							</label>
							<Input
								type="email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-[#0f0f0f] font-medium focus:outline-none focus:border-[#00E6B8] focus:ring-2 focus:ring-[#00E6B8]/20 transition-all"
								placeholder="nama@perusahaan.com"
								required
							/>
						</div>

						<div>
							<label className="block text-sm font-semibold text-[#0f0f0f] mb-2">
								Kata Sandi
							</label>
							<Input
								type="password"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-[#0f0f0f] font-medium focus:outline-none focus:border-[#00E6B8] focus:ring-2 focus:ring-[#00E6B8]/20 transition-all"
								placeholder="••••••••"
								required
							/>
							<p className="mt-2 text-xs text-gray-400">Minimal 8 karakter</p>
						</div>

						<div className="flex items-start gap-2">
							<Checkbox
								checked={agreeTerms}
								onCheckedChange={(checked) => setAgreeTerms(checked as boolean)}
								className="w-4 h-4 mt-0.5 rounded border-gray-300 text-[#00E6B8] focus:ring-[#00E6B8]"
								required
							/>
							<span className="text-sm text-gray-500">
								Saya setuju dengan{' '}
								<Link
									href="/terms"
									className="font-semibold text-[#00E6B8] hover:underline"
								>
									Ketentuan
								</Link>{' '}
								dan{' '}
								<Link
									href="/privacy"
									className="font-semibold text-[#00E6B8] hover:underline"
								>
									Kebijakan Privasi
								</Link>
							</span>
						</div>

						{error && (
							<div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
								{error}
							</div>
						)}

						<Button
							type="submit"
							disabled={isLoading}
							className="w-full py-3 bg-[#00E6B8] text-[#0f0f0f] font-bold rounded-lg hover:bg-[#00e6b8] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
						>
							{isLoading ? 'Membuat akun...' : 'Buat akun'}
						</Button>
					</AuthForm>

					<p className="mt-8 text-center text-gray-500">
						Sudah punya akun?{' '}
						<Link
							href="/login"
							className="font-semibold text-[#00E6B8] hover:underline"
						>
							Masuk
						</Link>
					</p>
				</div>
			</AuthFormContainer>
		</AuthCard>
	)
}
