
import React, { useState } from 'react';
import { VoiceName, ToneStyle, VOPurpose, VOConfig, IntonationStyle } from '../types';
import { previewVoice } from '../services/geminiService';

interface VoiceSettingsProps {
  config: VOConfig;
  onChange: (updates: Partial<VOConfig>) => void;
}

const VOICES: { name: VoiceName; desc: string; label: string }[] = [
  { name: 'Zephyr', desc: 'Modern & Jernih', label: 'ZEPHYR' },
  { name: 'Kore', desc: 'Hangat & Menawan', label: 'KORE' },
  { name: 'Puck', desc: 'Ceria & Muda', label: 'PUCK' },
  { name: 'Charon', desc: 'Deep & Berwibawa', label: 'CHARON' },
  { name: 'Fenrir', desc: 'Tegas & Lugas', label: 'FENRIR' },
];

const VoiceSettings: React.FC<VoiceSettingsProps> = ({ config, onChange }) => {
  const [previewing, setPreviewing] = useState<string | null>(null);

  const handlePreview = async (e: React.MouseEvent, voice: VoiceName) => {
    e.stopPropagation();
    if (previewing) return;
    
    setPreviewing(voice);
    try {
      const { url } = await previewVoice(voice);
      const audio = new Audio(url);
      audio.onended = () => {
        setPreviewing(null);
        URL.revokeObjectURL(url);
      };
      await audio.play();
    } catch (err) {
      console.error(err);
      setPreviewing(null);
    }
  };

  return (
    <div className="space-y-8 bg-zinc-900/50 p-6 rounded-3xl border border-emerald-900/20 backdrop-blur-sm">
      {/* Voice Selection */}
      <div>
        <label className="block text-xs font-black text-emerald-500 mb-4 uppercase tracking-[0.2em]">Pilih Karakter Suara</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {VOICES.map((v) => (
            <button
              key={v.name}
              onClick={() => onChange({ voiceName: v.name })}
              className={`relative p-4 rounded-2xl border text-left transition-all duration-300 group ${
                config.voiceName === v.name
                  ? 'border-emerald-500 bg-emerald-500/10 shadow-lg shadow-emerald-500/5'
                  : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700'
              }`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className={`font-black text-sm transition-colors ${config.voiceName === v.name ? 'text-emerald-400' : 'text-zinc-400'}`}>
                  {v.label}
                </span>
                <button
                  onClick={(e) => handlePreview(e, v.name)}
                  className={`p-1.5 rounded-full transition-all ${
                    previewing === v.name ? 'bg-emerald-500 text-black' : 'bg-zinc-800 text-zinc-500 hover:text-emerald-400'
                  }`}
                  title="Preview Suara"
                >
                  {previewing === v.name ? (
                    <div className="w-3 h-3 border-2 border-black border-t-transparent animate-spin rounded-full"></div>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="m7 4 12 8-12 8V4z"/></svg>
                  )}
                </button>
              </div>
              <div className="text-[10px] text-zinc-500 font-bold uppercase">{v.desc}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label className="block text-xs font-black text-emerald-500 mb-2 uppercase tracking-widest">Gaya Suara</label>
          <select
            value={config.style}
            onChange={(e) => onChange({ style: e.target.value as ToneStyle })}
            className="w-full bg-black border border-zinc-800 text-zinc-300 text-sm rounded-xl focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 p-3 outline-none"
          >
            {Object.values(ToneStyle).map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-black text-emerald-500 mb-2 uppercase tracking-widest">Intonasi</label>
          <select
            value={config.intonation}
            onChange={(e) => onChange({ intonation: e.target.value as IntonationStyle })}
            className="w-full bg-black border border-zinc-800 text-zinc-300 text-sm rounded-xl focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 p-3 outline-none"
          >
            {Object.values(IntonationStyle).map((i) => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-xs font-black text-emerald-500 mb-2 uppercase tracking-widest">Tujuan VO</label>
          <select
            value={config.purpose}
            onChange={(e) => onChange({ purpose: e.target.value as VOPurpose })}
            className="w-full bg-black border border-zinc-800 text-zinc-300 text-sm rounded-xl focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 p-3 outline-none"
          >
            {Object.values(VOPurpose).map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="pt-4">
        <div className="flex justify-between items-center mb-4">
          <label className="text-xs font-black text-emerald-500 uppercase tracking-widest">Kecepatan Baca</label>
          <span className="px-2 py-1 bg-emerald-500 text-black text-[10px] font-black rounded-md">
            {config.speed.toFixed(1)}x
          </span>
        </div>
        <input
          type="range"
          min="0.5"
          max="1.5"
          step="0.1"
          value={config.speed}
          onChange={(e) => onChange({ speed: parseFloat(e.target.value) })}
          className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
        />
        <div className="flex justify-between mt-2 text-[10px] font-bold text-zinc-600 uppercase">
          <span>Sangat Lambat</span>
          <span>Normal</span>
          <span>Sangat Cepat</span>
        </div>
      </div>
    </div>
  );
};

export default VoiceSettings;
