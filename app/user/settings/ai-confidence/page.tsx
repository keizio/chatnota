'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { api, ApiError } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';

interface AISettings {
  confidenceThreshold: number;
  autoReply: boolean;
  autoCreateLead: boolean;
  sentimentAnalysis: boolean;
}

const THRESHOLDS = [
  { value: 20, label: 'Conservative', desc: 'Minimum false positives', color: '#1A1A1A' },
  { value: 50, label: 'Moderate', desc: 'Balanced approach', color: '#666666' },
  { value: 80, label: 'Aggressive', desc: 'Maximum lead capture', color: '#00E6B8' },
];

export default function AIConfidenceSettings() {
  const router = useRouter();
  const [confidenceLevel, setConfidenceLevel] = React.useState(70);
  const [autoCreateLead, setAutoCreateLead] = React.useState(false);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [message, setMessage] = React.useState<{ type: 'success' | 'error'; text: string } | null>(null);

  React.useEffect(() => {
    async function fetchSettings() {
      try {
        const settings = await api.settings.get();
        setConfidenceLevel(Math.round((settings.ai?.confidenceThreshold ?? 0.7) * 100));
        setAutoCreateLead(settings.ai?.autoCreateLead ?? false);
      } catch (err) {
        console.error('Failed to fetch AI settings:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchSettings();
  }, []);

  const getConfidenceLabel = (value: number) => {
    if (value < 33) return { label: 'Conservative', desc: 'Only high-confidence leads' };
    if (value < 66) return { label: 'Moderate', desc: 'Balanced detection' };
    return { label: 'Aggressive', desc: 'Capture all potential leads' };
  };

  const confidence = getConfidenceLabel(confidenceLevel);

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    try {
      await api.settings.updateAiSettings({
        confidenceThreshold: confidenceLevel / 100,
        autoCreateLead,
      });
      setMessage({ type: 'success', text: 'AI settings saved successfully' });
    } catch (err) {
      const error = err as ApiError;
      setMessage({ type: 'error', text: error.message || 'Failed to save AI settings' });
    } finally {
      setSaving(false);
    }
  };

  const handleAutoCreateLeadToggle = async () => {
    const newValue = !autoCreateLead;
    setSaving(true);
    try {
      await api.settings.updateAiSettings({ autoCreateLead: newValue });
      setAutoCreateLead(newValue);
    } catch (err) {
      const error = err as ApiError;
      setMessage({ type: 'error', text: error.message || 'Failed to update setting' });
    } finally {
      setSaving(false);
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
        <h1 className="text-3xl font-bold text-text mb-2">AI Confidence Threshold</h1>
        <p className="text-sm text-text-secondary">
          Adjust how aggressively the AI detects and categorizes leads
        </p>
      </div>

      {message && (
        <div className={`mb-6 p-4 rounded-[4px] ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message.text}
        </div>
      )}

      <div className="space-y-8">
        <div className="border border-border p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-bold text-lg text-text">Detection Sensitivity</h2>
              <p className="text-xs text-text-secondary mt-1">Current setting: {confidence.label}</p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-bold text-text">{confidenceLevel}%</span>
            </div>
          </div>

          <div className="space-y-6">
            <Slider
              value={[confidenceLevel]}
              onValueChange={(values) => setConfidenceLevel(values[0])}
              max={100}
              step={1}
            />
            
            <div className="flex justify-between text-xs font-bold text-text-secondary">
              <span>Conservative</span>
              <span>Moderate</span>
              <span>Aggressive</span>
            </div>
          </div>

          <div className="mt-8 p-4 bg-surface">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: confidenceLevel < 33 ? '#1A1A1A' : confidenceLevel < 66 ? '#666666' : '#00E6B8' }}></div>
              <p className="font-bold text-text">{confidence.label}</p>
            </div>
            <p className="text-sm text-text-secondary">{confidence.desc}</p>
          </div>
        </div>

        <div className="border border-border p-6">
          <h2 className="font-bold text-lg text-text mb-4">Threshold Presets</h2>
          <div className="space-y-3">
            {THRESHOLDS.map((threshold) => (
              <button
                key={threshold.value}
                onClick={() => setConfidenceLevel(threshold.value)}
                className={`w-full p-4 border rounded-[4px] text-left transition-colors ${
                  confidenceLevel === threshold.value 
                    ? 'border-black bg-black' 
                    : 'border-border hover:border-gray-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`font-bold ${confidenceLevel === threshold.value ? 'text-white' : 'text-text'}`}>
                      {threshold.label}
                    </p>
                    <p className={`text-xs ${confidenceLevel === threshold.value ? 'text-gray-300' : 'text-text-secondary'}`}>
                      {threshold.desc}
                    </p>
                  </div>
                  <span className={`font-bold ${confidenceLevel === threshold.value ? 'text-white' : 'text-text'}`}>
                    {threshold.value}%
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="border border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-lg text-text">Auto-Create Leads</h2>
              <p className="text-xs text-text-secondary mt-1">Automatically create leads from incoming messages</p>
            </div>
            <Switch
              checked={autoCreateLead}
              onCheckedChange={handleAutoCreateLeadToggle}
              disabled={saving}
            />
          </div>
        </div>

        <div className="border border-border p-6">
          <h2 className="font-bold text-lg text-text mb-4">Impact Preview</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-surface">
              <p className="text-2xl font-bold text-text">{confidenceLevel < 33 ? '12' : confidenceLevel < 66 ? '28' : '45'}</p>
              <p className="text-xs text-text-secondary">Leads/Day</p>
            </div>
            <div className="text-center p-4 bg-surface">
              <p className="text-2xl font-bold text-text">{confidenceLevel < 33 ? '95%' : confidenceLevel < 66 ? '82%' : '67%'}</p>
              <p className="text-xs text-text-secondary">Accuracy</p>
            </div>
            <div className="text-center p-4 bg-surface">
              <p className="text-2xl font-bold text-text">{confidenceLevel < 33 ? '3%' : confidenceLevel < 66 ? '8%' : '15%'}</p>
              <p className="text-xs text-text-secondary">False Positives</p>
            </div>
          </div>
        </div>

        <Button 
          onClick={handleSave} 
          disabled={saving}
          className="w-full"
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </main>
  );
}
