
import React, { useRef, useState, useEffect } from 'react';
import { GeneratedAudio } from '../types';

interface AudioPlayerProps {
  audio: GeneratedAudio;
  onRemove: (id: string) => void;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ audio, onRemove }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    const updateProgress = () => {
      setProgress((el.currentTime / el.duration) * 100);
      setCurrentTime(el.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(el.duration);
    };

    const handleEnded = () => setIsPlaying(false);

    el.addEventListener('timeupdate', updateProgress);
    el.addEventListener('loadedmetadata', handleLoadedMetadata);
    el.addEventListener('ended', handleEnded);
    return () => {
      el.removeEventListener('timeupdate', updateProgress);
      el.removeEventListener('loadedmetadata', handleLoadedMetadata);
      el.removeEventListener('ended', handleEnded);
    };
  }, []);

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="bg-black border border-emerald-900/20 rounded-2xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-300 group">
      <div className="p-4 flex flex-col gap-3">
        <div className="flex items-center gap-4">
          <button
            onClick={togglePlay}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-emerald-500 hover:bg-emerald-400 text-black transition-all flex-shrink-0 shadow-lg shadow-emerald-500/20"
          >
            {isPlaying ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="ml-1"><path d="m7 4 12 8-12 8V4z"/></svg>
            )}
          </button>

          <div className="flex-1 min-w-0">
            <h3 className="text-xs font-bold text-zinc-100 truncate mb-1">
              {audio.config.text}
            </h3>
            <div className="flex gap-2 flex-wrap">
              <span className="text-[9px] px-1.5 py-0.5 bg-zinc-900 rounded-md border border-zinc-800 text-emerald-400 font-black uppercase tracking-tighter">
                {audio.config.voiceName}
              </span>
              <span className="text-[9px] px-1.5 py-0.5 bg-zinc-900 rounded-md border border-zinc-800 text-zinc-400 font-bold uppercase tracking-tighter">
                {audio.config.intonation}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <a
              href={audio.url}
              download={`tutur_${audio.id}.wav`}
              className="p-2 text-zinc-500 hover:text-emerald-400 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
            </a>
            <button
              onClick={() => onRemove(audio.id)}
              className="p-2 text-zinc-500 hover:text-rose-500 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
            </button>
          </div>
        </div>

        <div className="space-y-1">
          <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-full transition-all duration-100" style={{ width: `${progress}%` }}></div>
          </div>
          <div className="flex justify-between text-[9px] font-black text-zinc-600 uppercase tracking-widest">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>
      <audio ref={audioRef} src={audio.url} className="hidden" />
    </div>
  );
};

export default AudioPlayer;
