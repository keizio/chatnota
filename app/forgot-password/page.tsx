'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  AuthCard,
  AuthBranding,
  AuthFormContainer,
  AuthForm,
} from '@/components/ui/auth-card';
import Logo from '@/components/icons/Logo'
import { useAuth } from '@/hooks/useAuth';
import { api, ApiError } from '@/lib/api';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/user');
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await api.auth.forgotPassword(email);
      setIsSubmitted(true);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message || 'Failed to send reset link. Please try again.');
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
						<Logo width={240} height={120} color="#0C2340" bgColor="white" />
					</div>

					{isSubmitted ? (
						<div className="text-center">
							<div className="w-16 h-16 bg-[#00E6B8]/20 rounded-full flex items-center justify-center mx-auto mb-6">
								<svg
									className="w-8 h-8 text-[#00E6B8]"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
								>
									<path d="M5 13l4 4L19 7" />
								</svg>
							</div>
							<h2 className="text-2xl font-bold text-[#0f0f0f] mb-2">
								Periksa email Anda
							</h2>
							<p className="text-gray-500 mb-8">
								Kami telah mengirim link reset kata sandi ke{' '}
								<span className="font-medium text-[#0f0f0f]">{email}</span>
							</p>
							<Link
								href="/login"
								className="inline-flex items-center justify-center w-full py-3 px-4 bg-[#00E6B8] text-[#0f0f0f] font-bold rounded-lg hover:bg-[#00e6b8] transition-colors"
							>
								Kembali ke Masuk
							</Link>
						</div>
					) : (
						<>
							<div className="mb-8">
								<h2 className="text-2xl font-bold text-[#0f0f0f] mb-2">
									Lupa kata sandi?
								</h2>
								<p className="text-gray-500">
									Tidak perlu khawatir, kami akan mengirim instruksi reset
								</p>
							</div>

							<AuthForm onSubmit={handleSubmit}>
								{error && (
									<div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
										{error}
									</div>
								)}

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

								<Button
									type="submit"
									disabled={isLoading}
									className="w-full py-3 bg-[#00E6B8] text-[#0f0f0f] font-bold rounded-lg hover:bg-[#00e6b8] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
								>
									{isLoading ? 'Mengirim...' : 'Reset kata sandi'}
								</Button>
							</AuthForm>

							<div className="mt-8">
								<Link
									href="/login"
									className="flex items-center justify-center gap-2 text-gray-500 hover:text-[#0f0f0f] transition-colors"
								>
									<svg
										className="w-4 h-4"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="2"
									>
										<path d="M19 12H5M12 19l-7-7 7-7" />
									</svg>
									Kembali ke Masuk
								</Link>
							</div>
						</>
					)}
				</div>
			</AuthFormContainer>
		</AuthCard>
	)
}
