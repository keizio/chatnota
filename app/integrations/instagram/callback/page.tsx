'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { Loader2 } from 'lucide-react';

function InstagramCallbackContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const code = searchParams.get('code');
    const state = searchParams.get('state');

    if (code) {
      handleCallback(code, state || undefined);
    } else {
      setError('No authorization code received');
    }
  }, [searchParams]);

  const handleCallback = async (code: string, state?: string) => {
    try {
      await api.integrations.instagramCallback(code, state);
      router.push('/user/integrations?success=instagram');
    } catch (err) {
      setError('Failed to connect Instagram');
    }
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error}</p>
          <button
            onClick={() => router.push('/user/integrations')}
            className="text-[#00E6B8] hover:underline"
          >
            Kembali ke Integrasi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-[#00E6B8]" />
        <p className="text-gray-600">Menghubungkan ke Instagram...</p>
      </div>
    </div>
  );
}

export default function InstagramCallbackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="w-8 h-8 animate-spin text-[#00E6B8]" />
      </div>
    }>
      <InstagramCallbackContent />
    </Suspense>
  );
}
