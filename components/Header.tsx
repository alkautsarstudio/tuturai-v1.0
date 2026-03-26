
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6 px-6 border-b border-emerald-900/30 bg-black/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-emerald-500 p-2.5 rounded-2xl shadow-lg shadow-emerald-500/20 rotate-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-black"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tighter text-white">
              TUTUR <span className="text-emerald-400">AI</span>
            </h1>
            <p className="text-[10px] text-emerald-500/70 font-bold uppercase tracking-widest leading-none">Voice Over Studio</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 bg-emerald-500/5 px-4 py-2 rounded-full border border-emerald-500/10">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-xs font-semibold text-emerald-400">Sistem Aktif</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
