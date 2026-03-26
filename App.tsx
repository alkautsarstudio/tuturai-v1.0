
import React, { useState } from 'react';
import { VOConfig, ToneStyle, VOPurpose, GeneratedAudio, IntonationStyle } from './types';
import Header from './components/Header';
import VoiceSettings from './components/VoiceSettings';
import AudioPlayer from './components/AudioPlayer';
import { generateSpeech } from './services/geminiService';

const App: React.FC = () => {
  const [config, setConfig] = useState<VOConfig>({
    voiceName: 'Zephyr',
    style: ToneStyle.PROFESSIONAL,
    intonation: IntonationStyle.DYNAMIC,
    purpose: VOPurpose.MARKETING,
    speed: 1.0,
    text: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<GeneratedAudio[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleConfigChange = (updates: Partial<VOConfig>) => {
    setConfig(prev => ({ ...prev, ...updates }));
  };

  const handleGenerate = async () => {
    if (!config.text.trim()) {
      setError("Masukkan naskah terlebih dahulu.");
      return;
    }
    
    setError(null);
    setIsLoading(true);
    
    try {
      const result = await generateSpeech(config);
      const newAudio: GeneratedAudio = {
        id: Math.random().toString(36).substr(2, 9),
        blob: result.blob,
        url: result.url,
        config: { ...config },
        timestamp: Date.now()
      };
      setHistory(prev => [newAudio, ...prev]);
    } catch (err) {
      setError("Gagal membuat suara. Periksa koneksi atau naskah Anda.");
    } finally {
      setIsLoading(false);
    }
  };

  const removeAudio = (id: string) => {
    setHistory(prev => {
      const filtered = prev.filter(item => item.id !== id);
      const removed = prev.find(item => item.id === id);
      if (removed) URL.revokeObjectURL(removed.url);
      return filtered;
    });
  };

  return (
    <div className="min-h-screen flex flex-col pb-20 bg-black selection:bg-emerald-500/30 selection:text-emerald-400">
      <Header />
      
      <main className="flex-1 max-w-6xl mx-auto w-full p-6 mt-6">
        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Main Editor Section */}
          <div className="lg:col-span-8 space-y-10">
            {/* Script Input */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="text-xs font-black text-emerald-500 uppercase tracking-[0.2em]">Naskah Anda</label>
                <div className="flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                   <span className="text-[10px] font-bold text-zinc-500 uppercase">
                     {config.text.length} Karakter
                   </span>
                </div>
              </div>
              <div className="relative">
                <textarea
                  value={config.text}
                  onChange={(e) => handleConfigChange({ text: e.target.value })}
                  placeholder="Ketik atau tempel naskah voice over Anda di sini..."
                  className="w-full h-56 p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl text-zinc-200 placeholder-zinc-700 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all resize-none text-lg leading-relaxed shadow-2xl"
                />
                <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/20 to-transparent pointer-events-none rounded-b-3xl"></div>
              </div>
            </div>

            {/* Settings */}
            <VoiceSettings config={config} onChange={handleConfigChange} />

            {/* Action Bar */}
            <div className="sticky bottom-8 z-40 px-4 md:px-0">
              {error && (
                <div className="mb-4 p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-2xl text-center font-bold animate-in fade-in slide-in-from-bottom-2">
                  {error}
                </div>
              )}
              <button
                onClick={handleGenerate}
                disabled={isLoading || !config.text.trim()}
                className={`w-full py-5 rounded-3xl font-black text-sm uppercase tracking-[0.3em] flex items-center justify-center gap-4 transition-all transform active:scale-[0.98] ${
                  isLoading || !config.text.trim()
                    ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
                    : 'bg-emerald-500 text-black shadow-2xl shadow-emerald-500/20 hover:bg-emerald-400'
                }`}
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-4 border-black border-t-transparent animate-spin rounded-full"></div>
                    <span>Sedang Memproses...</span>
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M2 12h20"/><path d="m4.93 4.93 14.14 14.14"/><path d="m4.93 19.07 14.14-14.14"/></svg>
                    <span>Ciptakan Voice Over</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* History Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <h2 className="text-xs font-black text-emerald-500 uppercase tracking-widest">Daftar Hasil</h2>
              <span className="px-2 py-0.5 bg-zinc-900 rounded text-[9px] font-black text-zinc-500 border border-zinc-800">{history.length} FILE</span>
            </div>
            
            <div className="space-y-4 max-h-[calc(100vh-280px)] overflow-y-auto pr-2 custom-scrollbar">
              {history.length === 0 ? (
                <div className="py-24 flex flex-col items-center justify-center text-center opacity-10 select-none grayscale">
                  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-6"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>
                  <p className="text-xs font-black uppercase tracking-widest">Belum ada rekaman</p>
                </div>
              ) : (
                history.map(item => (
                  <AudioPlayer key={item.id} audio={item} onRemove={removeAudio} />
                ))
              )}
            </div>
          </div>

        </div>
      </main>

      <footer className="mt-24 py-12 border-t border-zinc-900 bg-black">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="text-zinc-600 text-[10px] font-black uppercase tracking-widest italic">Tutur AI Studio</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-zinc-600 hover:text-emerald-400 text-[10px] font-black uppercase tracking-widest transition-colors">Panduan</a>
            <a href="#" className="text-zinc-600 hover:text-emerald-400 text-[10px] font-black uppercase tracking-widest transition-colors">Privasi</a>
            <a href="#" className="text-zinc-600 hover:text-emerald-400 text-[10px] font-black uppercase tracking-widest transition-colors">Kontak</a>
          </div>
        </div>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #064e3b;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #10b981;
        }
      `}</style>
    </div>
  );
};

export default App;
