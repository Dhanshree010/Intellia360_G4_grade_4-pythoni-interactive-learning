import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { BgSymbols } from '../components/TopNav.jsx';
import { narrate, cheer, stopNarration } from '../utils/audio.js';
import { reflectNarration } from '../utils/narration.js';
import { PRACTICE_WORLDS } from '../codingData.js';

export function ReflectPhase({ xp, stars, bestStreak, worldResults, muted, onComplete }) {
  const [reflectionText, setReflectionText] = useState('');
  const minLength = 10;

  useEffect(() => {
    narrate(reflectNarration(), !muted);
    return () => stopNarration();
  }, [muted]);

  const handleSubmit = () => {
    narrate(cheer('Outstanding reflection! Lesson complete!'), !muted);
    try {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    } catch {}
    onComplete();
  };

  const charCount = reflectionText.trim().length;

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-4xl max-h-full bg-[#160b38]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-y-auto">
        <div className="w-24 h-2 bg-purple-400 rounded-full mb-2.5 shadow-[0_0_18px_rgba(168,85,247,0.85)] shrink-0" />

        <h2 className="font-display font-900 text-2xl sm:text-3xl text-white mb-3 flex items-center gap-3 shrink-0">
          <span className="text-3xl sm:text-4xl">🏆</span>
          <span>Reflect & Scoreboard</span>
        </h2>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-4 w-full mb-3 shrink-0">
          <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-2.5 sm:p-4 flex flex-col items-center text-center shadow-lg">
            <span className="text-2xl sm:text-3xl mb-0.5">✨</span>
            <span className="font-display font-900 text-xl sm:text-3xl text-amber-400 mb-0.5">{xp}</span>
            <span className="text-xs sm:text-sm font-900 text-slate-200">Total XP</span>
          </div>

          <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-2.5 sm:p-4 flex flex-col items-center text-center shadow-lg">
            <span className="text-2xl sm:text-3xl mb-0.5">⭐</span>
            <span className="font-display font-900 text-xl sm:text-3xl text-amber-400 mb-0.5">{stars} / 30</span>
            <span className="text-xs sm:text-sm font-900 text-slate-200">Stars</span>
          </div>

          <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-2.5 sm:p-4 flex flex-col items-center text-center shadow-lg">
            <span className="text-2xl sm:text-3xl mb-0.5">🔥</span>
            <span className="font-display font-900 text-xl sm:text-3xl text-amber-400 mb-0.5">{bestStreak}</span>
            <span className="text-xs sm:text-sm font-900 text-slate-200">Best Stars</span>
          </div>
        </div>

        <div className="w-full flex flex-col items-center mb-2.5 shrink-0">
          <span className="text-xs font-900 text-amber-400 tracking-wider uppercase mb-1.5">
            WORLD RESULTS
          </span>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 sm:gap-2 w-full">
            {PRACTICE_WORLDS.map((w, idx) => {
              const res = worldResults[idx];
              return (
                <div
                  key={w.id}
                  className="bg-[#1a0e42]/80 border-2 border-purple-400/30 rounded-xl p-1.5 sm:p-2 flex flex-col items-center justify-between text-center min-h-[48px] shadow-sm"
                >
                  <span className="text-[11px] sm:text-xs font-black text-slate-200">W{idx + 1}</span>
                  <span className="text-[11px] sm:text-xs font-900 text-amber-400 mt-0.5">
                    {res != null && res > 0 ? `${res}★` : '—'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="w-full border-t border-white/15 my-2 shrink-0" />

        <div className="w-full flex items-start gap-3 sm:gap-4 mb-3 shrink-0">
          <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-[#1e0e4a] border-2 border-cyan-400 flex items-center justify-center text-2xl sm:text-3xl shadow-lg shrink-0 mt-1">
            🐍
          </div>

          <div className="flex-1 flex flex-col text-left">
            <h3 className="font-display font-900 text-sm sm:text-lg text-white mb-1.5 leading-tight">
              What did you learn about creating interactive Python programs? Explain it to PyBot with an example!
            </h3>

            <div className="w-full bg-[#0e0626] border-2 border-purple-400/40 rounded-2xl p-3 flex flex-col relative shadow-inner">
              <textarea
                rows="2"
                value={reflectionText}
                onChange={e => setReflectionText(e.target.value)}
                placeholder="Dear PyBot, I learned that print() and input() let my program..."
                className="w-full bg-transparent text-sm sm:text-base font-extrabold text-white placeholder-slate-400 outline-none resize-none font-sans"
              />
              <div className="text-xs font-black text-slate-300 text-right mt-1">
                {charCount} / {minLength} min chars
              </div>
            </div>
          </div>
        </div>

        <button
          disabled={charCount < minLength}
          onClick={handleSubmit}
          className="btn-gold font-display font-900 text-base sm:text-lg px-8 sm:px-10 py-2.5 sm:py-3 rounded-full shadow-[0_0_25px_rgba(250,204,21,0.65)] hover:scale-105 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
        >
          Complete Lesson! 🎉
        </button>
      </div>
    </div>
  );
}

export function CelebrationScreen({ xp, stars, onRestart }) {
  useEffect(() => {
    try {
      confetti({ particleCount: 150, spread: 90, origin: { y: 0.5 } });
    } catch {}
    return () => stopNarration();
  }, []);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-4 relative overflow-hidden select-none z-20">
      <BgSymbols />

      <div className="w-full max-w-md max-h-full glass-card flex flex-col items-center text-center fade-in-up z-30 my-auto py-6 px-6 overflow-y-auto">
        <span className="text-5xl mb-2 animate-bounce">🎓🏆</span>

        <div className="bg-[#1c0d38] border border-amber-400/40 text-amber-300 text-xs font-bold px-4 py-1 rounded-full mb-2">
          Grade 4 Coding Mastered!
        </div>

        <h1 className="font-display font-900 text-2xl sm:text-3xl text-white mb-2">
          Python Quest Complete!
        </h1>

        <p className="text-slate-300 text-xs sm:text-sm mb-4 leading-relaxed">
          Congratulations! You mastered print() and input(), variables and data types, Python math, logical thinking, and built 4 interactive programs!
        </p>

        <div className="w-full bg-[#14082c] border border-white/10 rounded-2xl p-4 flex justify-around items-center mb-5">
          <div className="flex flex-col items-center">
            <span className="text-amber-400 font-display font-900 text-lg">{xp} XP</span>
            <span className="text-slate-400 text-[10px]">Total Score</span>
          </div>
          <div className="h-8 w-px bg-white/10" />
          <div className="flex flex-col items-center">
            <span className="text-amber-300 font-display font-900 text-lg">{stars} ⭐</span>
            <span className="text-slate-400 text-[10px]">Stars Earned</span>
          </div>
        </div>

        <button onClick={onRestart} className="btn-gold text-sm px-8 py-3">
          🔄 Play Module Again
        </button>
      </div>
    </div>
  );
}
