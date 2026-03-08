import React from 'react';
import type { Platform } from '@/lib/types';

interface SocialIconProps {
  platform: Platform;
  className?: string;
}

export function TikTokIcon({ className = "w-5 h-5" }: { platform?: 'tiktok'; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export function FacebookIcon({ className = "w-5 h-5" }: { platform?: 'facebook'; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export function InstagramIcon({ className = "w-5 h-5" }: { platform?: 'instagram'; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.266.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.322a1.44 1.44 0 110-2.88 1.44 1.44 0 010 2.88z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "w-5 h-5" }: { platform?: 'whatsapp'; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.47-.148-.67.15-.23.297-.921.967-1.129 1.167-.168.199-.337.223-.634.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371 0-.57 0-.198 0-.52.075-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-3.055 2.289-5.044 5.933-5.044 9.869 0 1.193.147 2.366.428L2 22 3.491l3.585-.897a9.875 9.875 0 004.614 1.176h.005c5.487 0 9.975-4.488 9.975-9.975 0-2.665-1.035-5.171-2.914-7.055-1.879-1.876-4.37-2.919-7.006-2.92zm7.897 17.76h.005c-.6 0-1.193-.15-1.738-.434l-.124-.067-4.804 1.266.287-4.401-.028-.045a9.926 9.926 0 01-1.512-5.228c0-5.487 4.487-9.974 9.974-9.974 2.661 0 5.147 1.029 7.021 2.904 1.875 1.876 2.905 4.362 2.905 7.021 0 5.487-4.487 9.975-9.975 9.975z" />
    </svg>
  );
}

export function TwitterIcon({ className = "w-5 h-5" }: { platform?: 'twitter'; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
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
