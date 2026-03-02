'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SecuritySettings() {
  const router = useRouter();
  const [currentPassword, setCurrentPassword] = React.useState('');
  const [newPassword, setNewPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [twoFactorEnabled, setTwoFactorEnabled] = React.useState(true);

  const sessions = [
    { device: 'MacBook Pro', location: 'San Francisco, CA', lastActive: 'Active now', current: true },
    { device: 'iPhone 14', location: 'San Francisco, CA', lastActive: '2 hours ago', current: false },
    { device: 'Windows PC', location: 'New York, NY', lastActive: '3 days ago', current: false },
  ];

  return (
    <main className="max-w-2xl mx-auto px-6 py-8 relative z-10">
      <button onClick={() => router.back()} className="text-sm font-bold text-text-secondary hover:text-text mb-4 flex items-center gap-2">
        ← Back to Settings
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">Account Security</h1>
        <p className="text-sm text-text-secondary">
          Manage your password, two-factor authentication, and active sessions
        </p>
      </div>

      <div className="space-y-8">
        <div className="border border-border p-6">
          <h2 className="font-bold text-lg text-text mb-6">Change Password</h2>
          <div className="space-y-4">
            <div>
              <label className="label-text mb-2 block">Current Password</label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="input-field"
                placeholder="Enter current password"
              />
            </div>
            <div>
              <label className="label-text mb-2 block">New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="input-field"
                placeholder="Enter new password"
              />
            </div>
            <div>
              <label className="label-text mb-2 block">Confirm New Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="input-field"
                placeholder="Confirm new password"
              />
            </div>
            <button className="btn-primary">Update Password</button>
          </div>
        </div>

        <div className="border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-bold text-lg text-text">Two-Factor Authentication</h2>
              <p className="text-xs text-text-secondary mt-1">Add an extra layer of security to your account</p>
            </div>
            <button
              onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
              className={`px-4 py-2 font-bold text-sm rounded-[4px] transition-colors ${
                twoFactorEnabled 
                  ? 'bg-black text-white hover:bg-gray-800' 
                  : 'bg-gray-200 text-text hover:bg-gray-300'
              }`}
            >
              {twoFactorEnabled ? 'Enabled' : 'Disabled'}
            </button>
          </div>
          {twoFactorEnabled && (
            <div className="bg-surface p-4">
              <p className="text-sm text-text font-bold mb-2">Authenticator App</p>
              <p className="text-xs text-text-secondary">Use Google Authenticator or similar apps to generate codes</p>
              <button className="mt-4 text-sm font-bold text-primary hover:underline">Setup Authenticator</button>
            </div>
          )}
        </div>

        <div className="border border-border p-6">
          <h2 className="font-bold text-lg text-text mb-6">Active Sessions</h2>
          <div className="space-y-4">
            {sessions.map((session, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-surface">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-black flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="3" width="20" height="14" rx="2" />
                      <path d="M8 21h8m-4-4v4" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-text">{session.device}</p>
                    <p className="text-xs text-text-secondary">{session.location} • {session.lastActive}</p>
                  </div>
                </div>
                {session.current ? (
                  <span className="text-xs font-bold text-success">Current</span>
                ) : (
                  <button className="text-xs font-bold text-error hover:underline">Revoke</button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
