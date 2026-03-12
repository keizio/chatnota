import React from 'react';
import type { Platform } from '@/lib/types';

interface SocialIconProps {
  platform: Platform;
  className?: string;
}

function getSizeFromClass(className?: string): { width: number; height: number } {
  const sizeMatch = className?.match(/w-(\d+)/);
  const size = sizeMatch ? parseInt(sizeMatch[1]) * 4 : 20;
  return { width: size, height: size };
}

export function TikTokIcon({ className = "w-5 h-5" }: { platform?: 'tiktok'; className?: string }) {
  const { width, height } = getSizeFromClass(className);
  
  return (
    <svg 
      className={className} 
      width={width} 
      height={height}
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export function FacebookIcon({ className = "w-5 h-5" }: { platform?: 'facebook'; className?: string }) {
  const { width, height } = getSizeFromClass(className);
  
  return (
    <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export function InstagramIcon({ className = "w-5 h-5" }: { platform?: 'instagram'; className?: string }) {
  const { width, height } = getSizeFromClass(className);
  
  return (
    <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.01 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.757-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "w-5 h-5" }: { platform?: 'whatsapp'; className?: string }) {
  const { width, height } = getSizeFromClass(className);
  
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.957-1.302C8.353 21.577 10.116 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 1.5c4.694 0 8.5 3.806 8.5 8.5s-3.806 8.5-8.5 8.5c-1.716 0-3.31-.508-4.643-1.378l-.333-.217-3.076.808.822-2.996-.238-.378A8.465 8.465 0 013.5 12c0-4.694 3.806-8.5 8.5-8.5zm2.97 10.463c-.15-.075-.883-.437-1.02-.487-.137-.05-.237-.075-.337.075-.1.15-.387.487-.474.587-.087.1-.175.113-.325.038-.15-.075-.633-.234-1.206-.744-.446-.398-.747-.89-.834-1.04-.087-.15-.01-.23.066-.305.068-.067.15-.175.225-.262.075-.088.1-.15.15-.25.05-.1.025-.188-.013-.263-.037-.075-.337-.812-.462-1.112-.122-.294-.246-.254-.337-.258-.087-.005-.187-.005-.287-.005-.1 0-.263.037-.4.187-.137.15-.525.513-.525 1.25s.538 1.45.613 1.55c.075.1 1.057 1.613 2.562 2.262.358.155.637.247.855.316.36.114.687.098.946.06.288-.043.883-.362 1.008-.712.125-.35.125-.65.087-.712-.037-.063-.137-.1-.287-.175z"
        fill="currentColor"
      />
      <path
        d="M9.5 8.5h2.5c1.1 0 2 .9 2 2s-.9 2-2 2h-2.5v3h-1.5v-7zm1.5 3h1c.276 0 .5-.224.5-.5s-.224-.5-.5-.5h-1v1z"
        fill="currentColor"
      />
    </svg>
  )
}

export function TwitterIcon({ className = "w-5 h-5" }: { platform?: 'twitter'; className?: string }) {
  const { width, height } = getSizeFromClass(className);
  
  return (
    <svg className={className} width={width} height={height} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function SocialIcon({ platform, className = "w-5 h-5" }: SocialIconProps) {
  switch (platform) {
    case 'instagram':
      return <InstagramIcon className={className} />;
    case 'whatsapp':
      return <WhatsAppIcon className={className} />;
    case 'twitter':
      return <TwitterIcon className={className} />;
    case 'tiktok':
      return <TikTokIcon className={className} />;
    case 'facebook':
      return <FacebookIcon className={className} />;
    default:
      return null;
  }
}

export function getPlatformColor(platform: string): string {
  switch (platform) {
    case 'instagram':
      return 'bg-pink-50 text-pink-600';
    case 'whatsapp':
      return 'bg-green-50 text-green-600';
    case 'twitter':
      return 'bg-sky-50 text-sky-600';
    case 'tiktok':
      return 'bg-gray-900 text-white';
    case 'facebook':
      return 'bg-blue-50 text-blue-600';
    default:
      return 'bg-gray-50 text-gray-600';
  }
}

export function getPlatformLabel(platform: string): string {
  const labels: Record<string, string> = {
    instagram: 'IG',
    whatsapp: 'WA',
    twitter: 'X',
    tiktok: 'TikTok',
    facebook: 'FB',
  };
  return labels[platform] || platform;
}
