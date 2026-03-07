'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { api, ApiError } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';

function AuthCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { updateUser } = useAuth();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleAuthCallback = async () => {
			const code = searchParams.get('code')
			const errorParam = searchParams.get('error')

			if (errorParam) {
				setError('Google login was denied. Please try again.')
				return
			}

			if (!code) {
				setError('No authorization code received.')
				return
			}

			try {
				const { accessToken, refreshToken } =
					await api.auth.googleCallback(code)

				const { setToken, setRefreshToken, setTokenExpiry } =
					await import('@/lib/cookies')

				setToken(accessToken, true)
				setRefreshToken(refreshToken, true)

				const payload = JSON.parse(atob(accessToken.split('.')[1]))
				setTokenExpiry(payload.exp)

				const profile = await api.auth.getProfile()
				updateUser({
					id: profile.id,
					email: profile.email,
					firstName: profile.firstName,
					lastName: profile.lastName,
					avatar: profile.avatar,
				})

				router.push('/user')
			} catch (err) {
				if (err instanceof ApiError) {
					setError(err.message || 'Login failed. Please try again.')
				} else {
					setError('An unexpected error occurred.')
				}
			}
		}

		handleAuthCallback()
  }, [searchParams, router, updateUser]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fafafa] p-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-[#0f0f0f] mb-2">Login Gagal</h1>
          <p className="text-gray-500 mb-6">{error}</p>
          <button
            onClick={() => router.push('/login')}
            className="inline-flex items-center justify-center px-6 py-3 bg-[#00E6B8] text-[#0f0f0f] font-bold rounded-lg hover:bg-[#00e6b8] transition-colors"
          >
            Kembali ke Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fafafa]">
      <div className="text-center">
        <div className="w-12 h-12 mx-auto mb-4 border-4 border-[#00E6B8] border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-500">Memproses login...</p>
      </div>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#fafafa]">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-4 border-4 border-[#00E6B8] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500">Memproses login...</p>
        </div>
      </div>
    }>
      <AuthCallbackContent />
    </Suspense>
  );
}
