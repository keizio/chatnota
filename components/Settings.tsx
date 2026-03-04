'use client';

import React from 'react';
import Link from 'next/link';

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
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0110 0v4" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="font-bold text-[#0f0f0f]">Account Security</p>
                <p className="text-xs text-gray-400">Password, 2FA, and session management</p>
              </div>
              <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </div>
          </div>
        </Link>

        <Link href="/user/settings/ai-confidence" className="block">
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:border-[#00E6B8] hover:shadow-md transition-all cursor-pointer mt-3">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#0f0f0f] rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v4m0 12v4m-10-10h4m12 0h4m-3.5-7.5l-2.8 2.8m-8.4 8.4l-2.8 2.8m0-13l2.8 2.8m8.4 8.4l2.8 2.8" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="font-bold text-[#0f0f0f]">AI Confidence Threshold</p>
                <p className="text-xs text-gray-400">Adjust lead detection sensitivity</p>
              </div>
              <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </div>
          </div>
        </Link>

        <Link href="/user/settings/tax-shipping" className="block">
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:border-[#00E6B8] hover:shadow-md transition-all cursor-pointer mt-3">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#0f0f0f] rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="1" />
                  <path d="M9 12h6m-6 4h6" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="font-bold text-[#0f0f0f]">Tax/Shipping Rules</p>
                <p className="text-xs text-gray-400">Avalara Sync and shipping configurations</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#00CC99]">● Connected</span>
                <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </div>
            </div>
          </div>
        </Link>

        <Link href="/user/settings/banking" className="block">
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:border-[#00E6B8] hover:shadow-md transition-all cursor-pointer mt-3">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#0f0f0f] rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="1" y="4" width="22" height="16" rx="2" />
                  <path d="M1 10h22" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="font-bold text-[#0f0f0f]">Connected Banking</p>
                <p className="text-xs text-gray-400">Payment gateways and bank accounts</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#00CC99]">● 2 Active</span>
                <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18l6-6-6-6" />
                </svg>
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
            <p className="text-gray-400">help@brightflow.io</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
