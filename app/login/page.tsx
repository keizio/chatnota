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

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await login(email, password, rememberMe);
      router.push('/user');
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message || 'Login failed. Please check your credentials.');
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
							Selamat datang kembali
						</h2>
						<p className="text-gray-500">
							Masukkan kredensial Anda untuk mengakses akun
						</p>
					</div>

					<AuthForm onSubmit={handleSubmit}>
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
						</div>

						<div className="flex items-center justify-between">
							<label className="flex items-center gap-2 cursor-pointer">
								<Checkbox 
									checked={rememberMe}
									onCheckedChange={(checked) => setRememberMe(checked as boolean)}
									className="w-4 h-4 rounded border-gray-300 text-[#00E6B8] focus:ring-[#00E6B8]" 
								/>
								<span className="text-sm text-gray-500">Ingat saya</span>
							</label>
							<Link
								href="/forgot-password"
								className="text-sm font-semibold text-[#00E6B8] hover:underline"
							>
								Lupa kata sandi?
							</Link>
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
							{isLoading ? 'Masuk...' : 'Masuk'}
						</Button>
					</AuthForm>

					<p className="mt-8 text-center text-gray-500">
						Belum punya akun?{' '}
						<Link
							href="/register"
							className="font-semibold text-[#00E6B8] hover:underline"
						>
							Daftar
						</Link>
					</p>
				</div>
			</AuthFormContainer>
		</AuthCard>
	)
}
