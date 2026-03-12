'use client';

import { useEffect, useState, useRef } from 'react';
import {
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
  TwitterIcon,
  TikTokIcon,
} from '@/components/icons/SocialIcons';

interface ParallaxIcon {
  id: number;
  icon: React.ReactNode;
  x: number;
  y: number;
  size: number;
  opacity: number;
  delay: number;
  duration: number;
  rotate: number;
}

const socialIcons: { type: string; component: React.ReactNode }[] = [
  { type: 'facebook', component: <FacebookIcon className="w-full h-full" /> },
  { type: 'instagram', component: <InstagramIcon className="w-full h-full" /> },
  { type: 'whatsapp', component: <WhatsAppIcon className="w-full h-full" /> },
  { type: 'twitter', component: <TwitterIcon className="w-full h-full" /> },
  { type: 'tiktok', component: <TikTokIcon className="w-full h-full" /> },
];

function generateIcons(count: number): ParallaxIcon[] {
  const icons: ParallaxIcon[] = [];
  const minDistance = 8;
  
  for (let i = 0; i < count; i++) {
    let x: number;
    let y: number;
    let attempts = 0;
    const isLeft = Math.random() > 0.5;
    
    do {
      x = isLeft 
        ? Math.random() * 30 
        : 70 + Math.random() * 30;
      y = Math.random() * 100;
      attempts++;
    } while (attempts < 50 && icons.some(existing => {
      const dx = Math.abs(existing.x - x);
      const dy = Math.abs(existing.y - y);
      const distance = Math.sqrt(dx * dx + dy * dy);
      return distance < minDistance;
    }));
    
    const randomIcon = socialIcons[Math.floor(Math.random() * socialIcons.length)];
    icons.push({
      id: i,
      icon: randomIcon.component,
      x,
      y,
      size: 24 + Math.random() * 48,
      opacity: 0.15 + Math.random() * 0.25,
      delay: Math.random() * 5,
      duration: 15 + Math.random() * 20,
      rotate: Math.random() * 360,
    });
  }
  return icons;
}

export default function ParallaxBackground() {
  const [icons, setIcons] = useState<ParallaxIcon[]>([]);
  const scrollYRef = useRef(0);

  useEffect(() => {
    setIcons(generateIcons(30));
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
      window.dispatchEvent(new CustomEvent('parallax-scroll', { detail: window.scrollY }));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <ParallaxScrollHandler />
      {icons.map((item) => (
        <ParallaxIconItem key={item.id} item={item} />
      ))}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </div>
  );
}

function ParallaxScrollHandler() {
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      forceUpdate(n => n + 1);
    };
    window.addEventListener('parallax-scroll', handleScroll);
    return () => window.removeEventListener('parallax-scroll', handleScroll);
  }, []);

  return null;
}

function ParallaxIconItem({ item }: { item: ParallaxIcon }) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;
      
      lastScrollY = currentScrollY;

      setOffset(prev => prev - delta * (0.05 + item.id * 0.002));
      ticking = false;
    };

    const handleWheel = () => {
      if (!ticking) {
        window.requestAnimationFrame(handleScroll);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleWheel, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleWheel);
      window.removeEventListener('wheel', handleWheel);
    };
  }, [item.id]);

  return (
    <div
      className="absolute text-[#00E6B8]"
      style={{
        left: `${item.x}%`,
        top: `${item.y}%`,
        width: `${item.size}px`,
        height: `${item.size}px`,
        opacity: item.opacity,
        transform: `translateY(${offset}px) rotate(${item.rotate}deg)`,
        transition: 'transform 0.1s ease-out',
        animation: `float ${item.duration}s ease-in-out infinite`,
        animationDelay: `${item.delay}s`,
      }}
    >
      {item.icon}
    </div>
  );
}
