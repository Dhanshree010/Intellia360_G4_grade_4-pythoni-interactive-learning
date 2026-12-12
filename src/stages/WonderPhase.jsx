import React, { useEffect } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { narrate, stopNarration } from '../utils/audio.js';
import { wonderNarration } from '../utils/narration.js';

export function WonderPhase({ muted, onNext }) {
  useEffect(() => {
    narrate(wonderNarration(), !muted);
    return () => stopNarration();
  }, [muted]);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-4 relative overflow-hidden select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-2xl max-h-full glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto overflow-y-auto">
        <div className="phase-band phase-band--wonder shrink-0" />

        <div className="flex items-center gap-2 mb-2 shrink-0">
          <span className="text-3xl">🔍</span>
          <span className="text-purple-300 font-display font-800 text-xs sm:text-sm tracking-wider uppercase">
            Phase 1: Wonder & Curiosity
          </span>
        </div>

        <h2 className="text-main-heading text-purple-200 mb-3 max-w-xl shrink-0">
          How Do Apps Talk Back to Us?
        </h2>

        <div className="w-full bg-[#1e143c]/90 border border-purple-400/30 rounded-2xl p-4 sm:p-6 mb-4 flex flex-col items-center shadow-xl shrink-0">
          <div className="text-number text-amber-300 text-3xl sm:text-5xl mb-2">
            1 Line of Code!
          </div>
          <p className="text-body text-slate-200 max-w-lg">
            Every time a game greets you by name or asks for your high score, a computer is following step-by-step instructions written in a coding language like <span className="text-amber-300 font-bold">Python</span>!
          </p>
        </div>

        <div className="flex items-center gap-3 bg-[#14082c]/80 border border-purple-500/30 rounded-2xl sm:rounded-full px-4 sm:px-5 py-2.5 mb-5 shrink-0">
          <div className="w-8 h-8 rounded-full bg-amber-400/20 text-amber-300 flex items-center justify-center font-bold text-lg shrink-0">
            🐍
          </div>
          <p className="text-slate-300 text-xs sm:text-sm font-semibold text-left">
            How can we teach a computer to ask questions, remember answers, and play games with us?
          </p>
        </div>

        <button onClick={onNext} className="btn-gold flex items-center gap-2 shrink-0">
          <span>Explore the Story</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
