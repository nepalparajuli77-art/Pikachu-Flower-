import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { chimeSynthesizer } from '../utils/audio';

export const AudioControl: React.FC = () => {
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    setIsMuted(chimeSynthesizer.getMuted());
  }, []);

  const handleToggle = () => {
    const nextState = chimeSynthesizer.toggleMute();
    setIsMuted(nextState);
  };

  return (
    <div className="fixed top-5 right-5 z-40">
      <button
        onClick={handleToggle}
        aria-label={isMuted ? 'Turn on gentle sound chimes' : 'Mute sound chimes'}
        className="flex items-center gap-2 px-3 py-2 rounded-full bg-slate-900/60 hover:bg-slate-800/80 backdrop-blur-md border border-white/10 text-slate-300 hover:text-white transition-all text-xs shadow-lg cursor-pointer"
        title={isMuted ? 'Unmute chimes' : 'Mute chimes'}
      >
        {isMuted ? (
          <>
            <VolumeX className="w-4 h-4 text-slate-400" />
            <span className="hidden sm:inline text-[11px] text-slate-400">Silent</span>
          </>
        ) : (
          <>
            <Volume2 className="w-4 h-4 text-amber-300 animate-pulse" />
            <span className="hidden sm:inline text-[11px] text-amber-200">Chimes On</span>
          </>
        )}
      </button>
    </div>
  );
};
