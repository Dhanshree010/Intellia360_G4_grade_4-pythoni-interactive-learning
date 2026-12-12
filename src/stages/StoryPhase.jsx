import React, { useState, useEffect } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { narrate, stopNarration } from '../utils/audio.js';
import { STORY_SLIDES, getStoryNarration } from '../utils/narration.js';

export function StoryPhase({ muted, onDone, onSlideChange }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = STORY_SLIDES[slideIdx];

  useEffect(() => {
    if (onSlideChange) {
      onSlideChange(slideIdx + 1, STORY_SLIDES.length);
    }
  }, [slideIdx, onSlideChange]);

  useEffect(() => {
    narrate(getStoryNarration(slideIdx), !muted);
    return () => stopNarration();
  }, [slideIdx, muted]);

  const goNext = () => {
    stopNarration();
    if (slideIdx < STORY_SLIDES.length - 1) {
      setSlideIdx(i => i + 1);
    } else {
      onDone();
    }
  };

  const goPrev = () => {
    stopNarration();
    if (slideIdx > 0) setSlideIdx(i => i - 1);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-between p-2 sm:p-4 relative overflow-hidden select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-5xl flex-1 min-h-0 bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-7 items-center fade-in-up z-20 overflow-y-auto md:overflow-hidden">
        {/* Left Column: Anime Story Illustration */}
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 h-52 sm:h-72 md:h-full md:max-h-[430px] w-full bg-black/40 flex items-center justify-center shrink-0">
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover rounded-2xl sm:rounded-3xl hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Right Column: Title, Narrative, Pull-Quote & Mascot Bubble */}
        <div className="flex flex-col items-start text-left justify-center gap-3 overflow-y-auto max-h-full py-1 pr-1">
          <h2 className="font-display font-900 text-xl sm:text-3xl md:text-4xl text-amber-400 leading-tight drop-shadow-md">
            {slide.title}
          </h2>

          <p className="text-slate-100 text-sm sm:text-lg md:text-xl leading-relaxed font-extrabold drop-shadow-sm">
            {slide.body}
          </p>

          {/* Pull-Quote Sparkle Pill */}
          <div className="w-full bg-[#1e0e45] border-2 border-amber-400/60 rounded-2xl px-4 py-2.5 text-center text-amber-300 font-display font-900 text-xs sm:text-base flex items-center justify-center gap-2 shadow-lg">
            <span className="shrink-0 text-lg">✨</span>
            <span className="leading-snug">"{slide.quote}"</span>
            <span className="shrink-0 text-lg">✨</span>
          </div>

          {/* Mascot Speech Bubble Pill */}
          <div className="flex items-center gap-3 w-full">
            <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-amber-400 flex items-center justify-center text-2xl sm:text-3xl shadow-lg shrink-0">
              🐍
            </div>
            <div className="bg-white text-[#0c031d] rounded-2xl px-4 sm:px-5 py-2.5 font-display font-900 text-xs sm:text-base shadow-xl flex-1 text-left leading-snug">
              {slide.bubble}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Row: Back, Dots, Next */}
      <div className="w-full max-w-4xl flex items-center justify-between pt-2.5 z-20 shrink-0 gap-2">
        <button
          onClick={goPrev}
          disabled={slideIdx === 0}
          className="bg-[#1c0d3a]/90 hover:bg-[#2c1859] border-2 border-white/30 text-white font-display font-900 text-sm sm:text-lg px-5 sm:px-8 py-2.5 sm:py-3 rounded-full cursor-pointer transition disabled:opacity-30 disabled:cursor-not-allowed shadow-xl hover:scale-105 shrink-0"
        >
          ← Back
        </button>

        {/* Dots Indicator */}
        <div className="flex items-center gap-2 sm:gap-3">
          {STORY_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                stopNarration();
                setSlideIdx(i);
              }}
              aria-label={`Go to slide ${i + 1}`}
              className={`rounded-full transition-all cursor-pointer ${
                i === slideIdx
                  ? 'w-3.5 h-3.5 sm:w-4 sm:h-4 bg-amber-400 shadow-[0_0_18px_rgba(250,204,21,0.9)]'
                  : 'w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        <button
          onClick={goNext}
          className="btn-gold text-sm sm:text-lg px-6 sm:px-9 py-2.5 sm:py-3 font-900 flex items-center gap-2 shadow-[0_0_35px_rgba(250,204,21,0.85)] hover:scale-105 shrink-0"
        >
          <span>{slideIdx === STORY_SLIDES.length - 1 ? 'Enter Lab 🧪' : 'Next'}</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
