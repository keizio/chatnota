'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { api, ApiError } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface Session {
  id: string;
  device: string;
  location: string;
  lastActive: string;
  current: boolean;
}

interface TwoFactorStatus {
  enabled: boolean;
  secret?: string;
  otpauthUrl?: string;
}

export default function SecuritySettings() {
  const router = useRouter();
  const [currentPassword, setCurrentPassword] = React.useState('');
  const [newPassword, setNewPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [twoFactorEnabled, setTwoFactorEnabled] = React.useState(false);
  const [twoFactorSetup, setTwoFactorSetup] = React.useState<TwoFactorStatus | null>(null);
  const [sessions, setSessions] = React.useState<Session[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [message, setMessage] = React.useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [showSetupModal, setShowSetupModal] = React.useState(false);
  const [setupCode, setSetupCode] = React.useState('');

  React.useEffect(() => {
    async function fetchData() {
      try {
        const [twoFactorStatus, sessionsData] = await Promise.all([
          api.users.getTwoFactorStatus(),
          api.users.getSessions(),
        ]);
        setTwoFactorEnabled(twoFactorStatus.enabled);
        setTwoFactorSetup(twoFactorStatus);
        setSessions(sessionsData);
      } catch (err) {
        console.error('Failed to fetch security data:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (newPassword !== confirmPassword) {
      setMessage({ type: 'error', text: 'New passwords do not match' });
      return;
    }

    if (newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters' });
      return;
    }

    setSaving(true);
    try {
      await api.users.changePassword(currentPassword, newPassword);
      setMessage({ type: 'success', text: 'Password changed successfully' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      const error = err as ApiError;
      setMessage({ type: 'error', text: error.message || 'Failed to change password' });
    } finally {
      setSaving(false);
    }
  };

  const handleTwoFactorToggle = async () => {
    setSaving(true);
    try {
      if (twoFactorEnabled) {
        await api.users.disableTwoFactor('');
        setTwoFactorEnabled(false);
        setMessage({ type: 'success', text: '2FA disabled successfully' });
      } else {
        const status = await api.users.getTwoFactorStatus();
        setTwoFactorSetup(status);
        setShowSetupModal(true);
      }
    } catch (err) {
      const error = err as ApiError;
      setMessage({ type: 'error', text: error.message || 'Failed to update 2FA' });
    } finally {
      setSaving(false);
    }
  };

  const handleSetupTwoFactor = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.users.enableTwoFactor(setupCode);
      setTwoFactorEnabled(true);
      setShowSetupModal(false);
      setSetupCode('');
      setMessage({ type: 'success', text: '2FA enabled successfully' });
    } catch (err) {
      const error = err as ApiError;
      setMessage({ type: 'error', text: error.message || 'Invalid verification code' });
    } finally {
      setSaving(false);
    }
  };

  const handleRevokeSession = async (sessionId: string) => {
    try {
      await api.users.revokeSession(sessionId);
      setSessions(sessions.filter(s => s.id !== sessionId));
      setMessage({ type: 'success', text: 'Session revoked' });
    } catch (err) {
      const error = err as ApiError;
      setMessage({ type: 'error', text: error.message || 'Failed to revoke session' });
    }
  };

  if (loading) {
    return (
      <main className="max-w-2xl mx-auto px-6 py-8 relative z-10">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0f0f0f]"></div>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-2xl mx-auto px-6 py-8 relative z-10">
      <Button variant="ghost" onClick={() => router.back()} className="mb-4">
        ← Back to Settings
      </Button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">Account Security</h1>
        <p className="text-sm text-text-secondary">
          Manage your password, two-factor authentication, and active sessions
        </p>
      </div>

      {message && (
        <div className={`mb-6 p-4 rounded-[4px] ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message.text}
        </div>
      )}

      <div className="space-y-8">
        <div className="border border-border p-6">
          <h2 className="font-bold text-lg text-text mb-6">Change Password</h2>
          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div>
              <Label htmlFor="current-password">Current Password</Label>
              <Input
                id="current-password"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                required
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="new-password">New Password</Label>
              <Input
                id="new-password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                required
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="confirm-password">Confirm New Password</Label>
              <Input
                id="confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                required
                className="mt-2"
              />
            </div>
            <Button type="submit" disabled={saving}>
              {saving ? 'Updating...' : 'Update Password'}
            </Button>
          </form>
        </div>

        <div className="border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-bold text-lg text-text">Two-Factor Authentication</h2>
              <p className="text-xs text-text-secondary mt-1">Add an extra layer of security to your account</p>
            </div>
            <Switch
              checked={twoFactorEnabled}
              onCheckedChange={handleTwoFactorToggle}
              disabled={saving}
            />
          </div>
          {twoFactorEnabled && (
            <div className="bg-surface p-4">
              <p className="text-sm text-text font-bold mb-2">Authenticator App</p>
              <p className="text-xs text-text-secondary">Use Google Authenticator or similar apps to generate codes</p>
              <Button 
                variant="link" 
                onClick={() => setShowSetupModal(true)}
                className="mt-4 p-0"
              >
                Manage Authenticator
              </Button>
            </div>
          )}
        </div>

        <div className="border border-border p-6 rounded-2xl bg-white shadow-sm">
          <h2 className="font-bold text-lg text-[#0f0f0f] mb-6">Active Sessions</h2>
          <div className="space-y-3">
            {sessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between p-4 rounded-xl bg-gray-50/50 hover:bg-gray-50 transition-colors border border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00E6B8]/20 to-[#00E6B8]/5 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#00E6B8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="3" width="20" height="14" rx="2" />
                      <path d="M8 21h8m-4-4v4" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-[#0f0f0f]">{session.device}</p>
                    {session.location && session.lastActive && (
                      <p className="text-xs text-gray-500">{session.location} • {session.lastActive}</p>
                    )}
                  </div>
                </div>
                {session.current ? (
                  <span className="px-3 py-1.5 text-xs font-semibold bg-emerald-50 text-emerald-700 rounded-full">Current</span>
                ) : (
                  <Button 
                    variant="ghost" 
                    onClick={() => handleRevokeSession(session.id)}
                    className="text-rose-600 hover:text-rose-700 hover:bg-rose-50"
                  >
                    Revoke
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <Dialog open={showSetupModal} onOpenChange={setShowSetupModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Setup Authenticator</DialogTitle>
            <DialogDescription>
              Scan this QR code with your authenticator app
            </DialogDescription>
          </DialogHeader>
          {twoFactorSetup?.otpauthUrl && !twoFactorEnabled && (
            <div className="flex flex-col items-center">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(twoFactorSetup.otpauthUrl)}`} 
                alt="QR Code" 
                className="mb-4"
              />
              <p className="text-xs text-text-secondary text-center">
                Or enter this key manually: {twoFactorSetup.secret}
              </p>
            </div>
          )}
          <form onSubmit={handleSetupTwoFactor}>
            <div className="mb-4">
              <Label htmlFor="setup-code">Verification Code</Label>
              <Input
                id="setup-code"
                type="text"
                value={setupCode}
                onChange={(e) => setSetupCode(e.target.value)}
                placeholder="Enter 6-digit code"
                maxLength={6}
                required
                className="mt-2"
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setShowSetupModal(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? 'Verifying...' : 'Verify & Enable'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </main>
  );
}
