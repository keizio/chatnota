'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldIcon, ZapIcon, FileTextIcon, CreditCardIcon, ChevronRightIcon } from '@/components/icons/Icons';

export default function Settings() {
  return (
    <main className="p-8 relative z-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#0f0f0f] mb-2">Account Settings</h1>
        <p className="text-sm text-gray-500">
          Manage your account preferences and configurations
        </p>
      </div>

      <div className="space-y-0 max-w-2xl">
        <Link href="/user/settings/security" className="block">
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:border-[#00E6B8] hover:shadow-md transition-all cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#0f0f0f] rounded-xl flex items-center justify-center">
                <ShieldIcon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-[#0f0f0f]">Account Security</p>
                <p className="text-xs text-gray-400">Password, 2FA, and session management</p>
              </div>
              <ChevronRightIcon className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        </Link>

        <Link href="/user/settings/ai-confidence" className="block">
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:border-[#00E6B8] hover:shadow-md transition-all cursor-pointer mt-3">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#0f0f0f] rounded-xl flex items-center justify-center">
                <ZapIcon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-[#0f0f0f]">AI Confidence Threshold</p>
                <p className="text-xs text-gray-400">Adjust lead detection sensitivity</p>
              </div>
              <ChevronRightIcon className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        </Link>

        <Link href="/user/settings/tax-shipping" className="block">
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:border-[#00E6B8] hover:shadow-md transition-all cursor-pointer mt-3">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#0f0f0f] rounded-xl flex items-center justify-center">
                <FileTextIcon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-[#0f0f0f]">Tax/Shipping Rules</p>
                <p className="text-xs text-gray-400">Avalara Sync and shipping configurations</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#00CC99]">● Connected</span>
                <ChevronRightIcon className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          </div>
        </Link>

        <Link href="/user/settings/banking" className="block">
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:border-[#00E6B8] hover:shadow-md transition-all cursor-pointer mt-3">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#0f0f0f] rounded-xl flex items-center justify-center">
                <CreditCardIcon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-[#0f0f0f]">Connected Banking</p>
                <p className="text-xs text-gray-400">Payment gateways and bank accounts</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#00CC99]">● 2 Active</span>
                <ChevronRightIcon className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          </div>
        </Link>
      </div>

      <footer className="border-t border-gray-100 pt-6 mt-12 max-w-2xl">
        <div className="grid grid-cols-3 gap-6 text-sm">
          <div>
            <p className="font-semibold text-[#0f0f0f] mb-1">Version</p>
            <p className="text-gray-400">v1.0.0</p>
          </div>
          <div>
            <p className="font-semibold text-[#0f0f0f] mb-1">Plan</p>
            <p className="text-gray-400">Professional</p>
          </div>
          <div>
            <p className="font-semibold text-[#0f0f0f] mb-1">Support</p>
            <p className="text-gray-400">help@chatnota.id</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
