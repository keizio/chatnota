'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

export default function AIConfidenceSettings() {
  const router = useRouter();
  const [confidenceLevel, setConfidenceLevel] = React.useState(70);
  const [autoApprove, setAutoApprove] = React.useState(false);

  const getConfidenceLabel = (value: number) => {
    if (value < 33) return { label: 'Conservative', desc: 'Only high-confidence leads' };
    if (value < 66) return { label: 'Moderate', desc: 'Balanced detection' };
    return { label: 'Aggressive', desc: 'Capture all potential leads' };
  };

  const confidence = getConfidenceLabel(confidenceLevel);

  const thresholds = [
    { value: 20, label: 'Conservative', desc: 'Minimum false positives', color: '#1A1A1A' },
    { value: 50, label: 'Moderate', desc: 'Balanced approach', color: '#666666' },
    { value: 80, label: 'Aggressive', desc: 'Maximum lead capture', color: '#00FFCC' },
  ];

  return (
    <main className="max-w-2xl mx-auto px-6 py-8 relative z-10">
      <button onClick={() => router.back()} className="text-sm font-bold text-text-secondary hover:text-text mb-4 flex items-center gap-2">
        ← Back to Settings
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">AI Confidence Threshold</h1>
        <p className="text-sm text-text-secondary">
          Adjust how aggressively the AI detects and categorizes leads
        </p>
      </div>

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
            <input
              type="range"
              min="0"
              max="100"
              value={confidenceLevel}
              onChange={(e) => setConfidenceLevel(parseInt(e.target.value))}
              className="w-full h-3 bg-border appearance-none cursor-pointer rounded-full"
              style={{
                background: `linear-gradient(to right, #1A1A1A 0%, #1A1A1A ${confidenceLevel}%, #E0E0E0 ${confidenceLevel}%, #E0E0E0 100%)`,
              }}
            />
            
            <div className="flex justify-between text-xs font-bold text-text-secondary">
              <span>Conservative</span>
              <span>Moderate</span>
              <span>Aggressive</span>
            </div>
          </div>

          <div className="mt-8 p-4 bg-surface">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: confidenceLevel < 33 ? '#1A1A1A' : confidenceLevel < 66 ? '#666666' : '#00FFCC' }}></div>
              <p className="font-bold text-text">{confidence.label}</p>
            </div>
            <p className="text-sm text-text-secondary">{confidence.desc}</p>
          </div>
        </div>

        <div className="border border-border p-6">
          <h2 className="font-bold text-lg text-text mb-4">Threshold Presets</h2>
          <div className="space-y-3">
            {thresholds.map((threshold) => (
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
              <h2 className="font-bold text-lg text-text">Auto-Approve High Confidence</h2>
              <p className="text-xs text-text-secondary mt-1">Automatically approve invoices for leads above threshold</p>
            </div>
            <button
              onClick={() => setAutoApprove(!autoApprove)}
              className={`relative w-14 h-8 rounded-full transition-colors ${
                autoApprove ? 'bg-black' : 'bg-gray-300'
              }`}
            >
              <span
                className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-transform ${
                  autoApprove ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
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

        <button className="btn-primary w-full">Save Changes</button>
      </div>
    </main>
  );
}
