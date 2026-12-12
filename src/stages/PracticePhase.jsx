import React, { useState, useEffect, useRef } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { PRACTICE_WORLDS, makeQuestion } from '../codingData.js';
import { CodeSnippetCard } from '../components/CodeSnippetCard.jsx';
import { narrate, ask, cheer, instruct, stopNarration } from '../utils/audio.js';

export function PracticeWorldSelect({ worldResults, onPlay, onGoReflect }) {
  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);
  const allWorldsCompleted = worldResults.length === 10 && worldResults.every(r => r != null && r > 0);

  useEffect(() => {
    stopNarration();
    return () => stopNarration();
  }, []);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-5xl h-full max-h-full glass-card flex flex-col items-center text-center fade-in-up z-20 py-4 px-4 sm:px-6 overflow-hidden">
        <div className="phase-band phase-band--play mb-2 shrink-0" />

        <div className="w-full flex flex-wrap items-center justify-between gap-3 mb-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl sm:text-4xl">🎮</span>
            <div className="text-left">
              <h2 className="text-section-heading text-emerald-200 text-xl sm:text-3xl font-900">
                Python Coding Worlds
              </h2>
              <span className="text-xs sm:text-sm font-extrabold text-emerald-300">
                10 Themed Worlds · Need 4/10 Correct to Unlock Next World
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-[#14082c]/90 border-2 border-emerald-400/40 rounded-full px-4 py-1.5 flex items-center gap-2 shadow-lg">
              <span className="text-amber-400 text-base">⭐</span>
              <span className="font-display font-900 text-white text-sm sm:text-lg">
                {totalStars} / 30
              </span>
            </div>

            {allWorldsCompleted && (
              <button
                onClick={onGoReflect}
                className="btn-gold text-sm sm:text-base font-900 px-5 py-2 shadow-lg cursor-pointer animate-bounce"
              >
                Go to Reflect 📝
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 w-full flex-1 min-h-0 overflow-y-auto p-1">
          {PRACTICE_WORLDS.map((w, idx) => {
            const isUnlocked = idx === 0 || (worldResults[idx - 1] != null && worldResults[idx - 1] > 0);
            const stars = worldResults[idx];

            return (
              <button
                key={w.id}
                type="button"
                disabled={!isUnlocked}
                onClick={() => isUnlocked && onPlay(idx)}
                className={`p-3 sm:p-4 rounded-2xl border-2 flex flex-col items-center justify-between text-center transition-all duration-300 min-h-[135px] sm:min-h-[155px] ${
                  isUnlocked
                    ? 'bg-[#14082c]/95 border-emerald-400/50 hover:border-emerald-300 hover:scale-[1.03] cursor-pointer shadow-xl'
                    : 'bg-[#100724]/40 border-white/10 opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="w-full flex items-center justify-between text-xs font-black text-slate-300">
                  <span className="bg-white/10 px-2 py-0.5 rounded-md">W{idx + 1}</span>
                  <span className="text-emerald-300 font-mono font-bold">{w.range}</span>
                </div>

                <span className="text-3xl sm:text-5xl my-1 drop-shadow-md">{isUnlocked ? w.icon : '🔒'}</span>

                <span className="font-display font-900 text-white text-sm sm:text-base leading-tight line-clamp-1">
                  {w.name}
                </span>

                <div className="mt-1">
                  {isUnlocked ? (
                    stars != null && stars > 0 ? (
                      <span className="text-amber-400 text-sm sm:text-base tracking-widest font-black">
                        {'★'.repeat(stars)}{'☆'.repeat(3 - stars)}
                      </span>
                    ) : (
                      <span className="text-emerald-400 text-xs sm:text-sm font-900">Play →</span>
                    )
                  ) : (
                    <span className="text-slate-400 text-[11px] font-extrabold">Locked (Need 4/10)</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function PracticeQuiz({ worldIndex, muted, addXp, onFinish }) {
  const world = PRACTICE_WORLDS[worldIndex];
  const [qIndex, setQIndex] = useState(0);
  const [qData, setQData] = useState(() => makeQuestion(worldIndex, 0));
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [selectedHotspotId, setSelectedHotspotId] = useState(null);
  const [lives, setLives] = useState(3);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [popupState, setPopupState] = useState(null);

  const timerRef = useRef(null);

  // Build question on qIndex / worldIndex change
  useEffect(() => {
    const nextQ = makeQuestion(worldIndex, qIndex);
    setQData(nextQ);
    setSelectedIdx(null);
    setSelectedHotspotId(null);
    setShowHint(false);
    setPopupState(null);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      stopNarration();
    };
  }, [qIndex, worldIndex]);

  // Narrate ONLY when a fresh question appears (never put selectedIdx here so feedback audio is not killed!)
  useEffect(() => {
    if (lives <= 0) return;
    narrate(ask(qData.prompt), !muted);
    return () => stopNarration();
  }, [qData, muted]);

  const restartQuiz = () => {
    stopNarration();
    setQIndex(0);
    setLives(3);
    setStreak(0);
    setCorrectCount(0);
    setSelectedIdx(null);
    setSelectedHotspotId(null);
    setShowHint(false);
    setPopupState(null);
    setQData(makeQuestion(worldIndex, 0));
  };

  const handleToggleHint = () => {
    if (selectedIdx != null) return;
    setShowHint(prev => {
      const next = !prev;
      if (next) {
        narrate(instruct(qData.hint), !muted);
      } else {
        stopNarration();
      }
      return next;
    });
  };

  const handleOptionClick = (idx) => {
    if (selectedIdx != null || lives <= 0 || popupState != null) return;

    stopNarration();
    setSelectedIdx(idx);
    const isCorrect = idx === qData.correctIndex;

    let updatedLives = lives;
    let updatedCorrectCount = correctCount;

    if (isCorrect) {
      updatedCorrectCount = correctCount + 1;
      setCorrectCount(updatedCorrectCount);
      setStreak(s => s + 1);
      addXp(10);
      narrate(cheer('Correct! Great Python thinking!'), !muted);
      setPopupState({
        type: 'correct',
        title: 'Correct! 🎉',
        text: qData.explanation
      });
    } else {
      updatedLives = lives - 1;
      setLives(updatedLives);
      setStreak(0);
      narrate(instruct('Not quite! Check the explanation and try the next one.'), !muted);
      setPopupState({
        type: 'incorrect',
        title: 'Not quite!',
        text: `Tip: ${qData.explanation}`
      });
    }

    timerRef.current = setTimeout(() => {
      stopNarration();
      setPopupState(null);
      if (updatedLives > 0) {
        if (qIndex < 9) {
          setQIndex(i => i + 1);
        } else {
          let stars = 0;
          if (updatedCorrectCount >= 8) stars = 3;
          else if (updatedCorrectCount >= 6) stars = 2;
          else if (updatedCorrectCount >= 4) stars = 1;
          onFinish(worldIndex, stars);
        }
      }
    }, 1500);
  };

  const handleHotspotSelect = (spot) => {
    if (selectedIdx != null || lives <= 0 || popupState != null) return;
    setSelectedHotspotId(spot.id);
    if (spot.optionMatch) {
      const matchedIdx = qData.options.findIndex(o => o === spot.optionMatch);
      if (matchedIdx !== -1) {
        handleOptionClick(matchedIdx);
      }
    }
  };

  const isGameOver = lives <= 0;
  const progressPercent = Math.round(((qIndex + 1) / 10) * 100);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10">
      <BgSymbols />

      {popupState && !isGameOver && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4 fade-in-up">
          <div className={`w-80 sm:w-[420px] rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col items-center text-center border-4 border-white/20 scale-105 transition-all duration-300 ${
            popupState.type === 'correct'
              ? 'bg-gradient-to-b from-emerald-500 via-green-600 to-emerald-700 text-white shadow-[0_0_50px_rgba(52,211,153,0.7)]'
              : 'bg-gradient-to-b from-rose-500 via-red-600 to-rose-700 text-white shadow-[0_0_50px_rgba(244,63,94,0.7)]'
          }`}>
            <span className="text-6xl sm:text-7xl mb-3 drop-shadow-lg animate-bounce">
              {popupState.type === 'correct' ? '🎉' : '🥺'}
            </span>
            <h3 className="font-display font-900 text-3xl sm:text-4xl text-white mb-2 leading-tight">
              {popupState.title}
            </h3>
            <p className="font-extrabold text-sm sm:text-base text-slate-100 leading-relaxed max-w-sm">
              {popupState.text}
            </p>
          </div>
        </div>
      )}

      <div className="w-full max-w-4xl h-full max-h-full flex flex-col items-center text-center fade-in-up z-20 overflow-hidden">
        <div className="w-full flex items-center justify-between mb-2 shrink-0">
          <button
            onClick={() => {
              stopNarration();
              onFinish(worldIndex, null);
            }}
            className="bg-[#1c0e3a]/90 hover:bg-[#2e175c] border border-purple-400/40 text-slate-200 font-display font-900 text-xs sm:text-base px-4 sm:px-5 py-1.5 rounded-full flex items-center gap-1.5 cursor-pointer shadow-md transition"
          >
            <span>← Worlds</span>
          </button>

          {!isGameOver && (
            <button
              onClick={handleToggleHint}
              disabled={selectedIdx != null}
              className="bg-amber-950/80 hover:bg-amber-900 border border-amber-400/50 text-amber-200 font-display font-900 text-xs sm:text-sm px-4 py-1.5 rounded-full flex items-center gap-1.5 cursor-pointer shadow-md transition disabled:opacity-40"
            >
              <span>💡</span>
              <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
            </button>
          )}
        </div>

        <div className="w-full flex-1 min-h-0 bg-[#150a36]/95 border-2 border-purple-400/40 rounded-3xl p-3.5 sm:p-5 shadow-2xl backdrop-blur-md flex flex-col items-center relative overflow-y-auto">
          <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 text-white font-display font-900 text-sm sm:text-xl px-5 py-1 rounded-full shadow-[0_0_25px_rgba(244,63,94,0.75)] mb-2.5 flex items-center gap-2 shrink-0">
            <span>{world.icon}</span>
            <span>{world.name}</span>
          </div>

          <div className="w-full flex items-center justify-between px-2 sm:px-10 mb-2 shrink-0">
            <div className="bg-[#10072a] border border-purple-400/30 rounded-full px-3.5 py-1 flex items-center gap-1.5 shadow-inner">
              <span className="text-amber-400 text-sm">⭐</span>
              <span className="font-display font-900 text-white text-xs sm:text-base">{correctCount * 10}</span>
            </div>

            <div className="flex items-center gap-1.5">
              {[1, 2, 3].map(h => (
                <span key={h} className="text-lg sm:text-2xl drop-shadow-[0_0_12px_rgba(239,68,68,0.75)]">
                  {h <= lives ? '❤️' : '🖤'}
                </span>
              ))}
            </div>

            <div className="bg-[#10072a] border border-purple-400/30 rounded-full px-3.5 py-1 flex items-center gap-1.5 shadow-inner">
              <span className="text-amber-400 text-sm">🔥</span>
              <span className="font-display font-900 text-amber-300 text-xs sm:text-base">{streak}x</span>
            </div>
          </div>

          <div className="w-full flex items-center justify-between text-xs font-display font-900 text-slate-300 px-1 mb-1 shrink-0">
            <span>Question {qIndex + 1}/10</span>
            <span>{progressPercent}%</span>
          </div>

          <div className="w-full h-2 bg-purple-950/80 rounded-full mb-3 overflow-hidden border border-purple-500/20 shrink-0">
            <div
              className="h-full bg-cyan-400 rounded-full transition-all duration-300 shadow-[0_0_14px_rgba(56,189,248,0.85)]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {isGameOver ? (
            <div className="w-full my-auto flex flex-col items-center justify-center gap-4 py-6 shrink-0 fade-in-up">
              <span className="text-6xl drop-shadow-lg">🥺</span>
              <h3 className="font-display font-900 text-rose-500 text-3xl">Out of Hearts!</h3>
              <p className="font-extrabold text-slate-200 text-sm sm:text-base max-w-lg text-center leading-relaxed">
                PyBot says: "No worries! Every coder hits bugs before mastering them. Try again!"
              </p>

              <div className="flex items-center gap-4 mt-2">
                <button
                  onClick={restartQuiz}
                  className="btn-gold font-display font-900 text-sm sm:text-base px-6 py-2.5 rounded-full flex items-center gap-2 shadow-lg cursor-pointer hover:scale-105 transition"
                >
                  <span>🔁</span>
                  <span>Retry World</span>
                </button>
                <button
                  onClick={() => {
                    stopNarration();
                    onFinish(worldIndex, 0);
                  }}
                  className="bg-[#1c0d3a] hover:bg-[#2e175c] border border-purple-400/40 text-slate-200 font-display font-900 text-sm sm:text-base px-6 py-2.5 rounded-full flex items-center gap-2 shadow-md cursor-pointer transition"
                >
                  <span>🚪</span>
                  <span>Quit World</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="w-full flex flex-col items-center gap-3 flex-1 min-h-0">
              <div className="w-full bg-[#0c0520] border-2 border-purple-400/30 rounded-3xl p-3.5 sm:p-4 mt-3 flex flex-col items-center relative shadow-inner">
                <div className="bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-display font-900 text-[11px] sm:text-xs px-4 py-1 rounded-full shadow-[0_0_18px_rgba(250,204,21,0.7)] absolute -top-3.5 tracking-wider uppercase">
                  ✦ {world.rule}
                </div>

                <div className="mt-2 w-full flex justify-center">
                  <CodeSnippetCard
                    diagramData={qData.diagramData}
                    selectedHotspotId={selectedHotspotId}
                    onSelectHotspot={handleHotspotSelect}
                    disabled={selectedIdx != null}
                  />
                </div>

                <p className="font-display font-900 text-white text-sm sm:text-xl max-w-3xl text-center leading-snug mt-2">
                  {qData.prompt}
                </p>

                {showHint && (
                  <div className="mt-2 px-4 py-1.5 bg-amber-950/85 border border-amber-400/50 rounded-xl text-amber-200 text-xs sm:text-sm font-bold fade-in-up">
                    💡 Hint: {qData.hint}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full pb-1">
                {qData.options.map((opt, idx) => {
                  let btnStyle = 'bg-[#14082e]/95 border-2 border-purple-400/30 text-white hover:border-cyan-400 hover:bg-[#1f0f45]';
                  if (selectedIdx != null) {
                    if (idx === qData.correctIndex) {
                      btnStyle = 'bg-emerald-600 text-white border-2 border-emerald-300 font-900 shadow-[0_0_20px_rgba(52,211,153,0.65)] scale-[1.02]';
                    } else if (idx === selectedIdx) {
                      btnStyle = 'bg-rose-600 text-white border-2 border-rose-300 font-900 animate-shake';
                    } else {
                      btnStyle = 'bg-[#100724]/40 border-2 border-white/10 text-slate-400 opacity-40';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={selectedIdx != null}
                      onClick={() => handleOptionClick(idx)}
                      className={`py-2.5 sm:py-3 px-4 rounded-2xl font-display font-900 text-xs sm:text-base transition-all duration-200 cursor-pointer text-center shadow-lg ${btnStyle}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
