import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { CodeSnippetCard } from '../CodeSnippetCard.jsx';
import { narrate, cheer } from '../../utils/audio.js';

const BUG_CHALLENGES = [
  {
    title: 'Bug #1: Missing Quotes in print()',
    broken: [`print(Hello Python!)`],
    fixed: [`print("Hello Python!")`],
    output: 'Hello Python!',
    options: [
      { label: 'Add quotes: print("Hello Python!")', correct: true },
      { label: 'Change print to show', correct: false },
      { label: 'Remove the parentheses', correct: false }
    ]
  },
  {
    title: 'Bug #2: Adding 1 to Text Input',
    broken: [`age = input("Your age: ")`, `print(age + 1)`],
    fixed: [`age = int(input("Your age: "))`, `print(age + 1)`],
    output: '10',
    options: [
      { label: 'Wrap with int(): int(input("Your age: "))', correct: true },
      { label: 'Remove the number 1', correct: false },
      { label: 'Change age to my age', correct: false }
    ]
  },
  {
    title: 'Bug #3: Comparing in an if Statement',
    broken: [`if guess = 7`, `    print("You Win!")`],
    fixed: [`if guess == 7:`, `    print("You Win!")`],
    output: 'You Win!',
    options: [
      { label: 'Use == and add colon :', correct: true },
      { label: 'Delete the if word', correct: false },
      { label: 'Put quotes around if', correct: false }
    ]
  }
];

export function Station3LogicGames({ actIdx, muted }) {
  // Activity 1: Logic Gate & if / elif / else Decision Maker
  const [score, setScore] = useState(85);

  // Activity 2: Project 4 — Number Guessing Game
  const [secret, setSecret] = useState(() => Math.floor(Math.random() * 20) + 1);
  const [guessInput, setGuessInput] = useState('');
  const [guessHistory, setGuessHistory] = useState([]);
  const [guessStatus, setGuessStatus] = useState(null);
  const [guessError, setGuessError] = useState('');

  // Activity 3: Bug Buster
  const [bugIdx, setBugIdx] = useState(0);
  const [solvedBugs, setSolvedBugs] = useState({});
  const [bugError, setBugError] = useState(false);

  if (actIdx === 0) {
    const branch = score >= 80 ? 'if' : score >= 50 ? 'elif' : 'else';
    const reward =
      branch === 'if'
        ? '🏆 Gold Trophy! Awesome!'
        : branch === 'elif'
        ? '⭐ Silver Star! Good job!'
        : '💪 Keep Coding! You got this!';

    return (
      <div className="flex flex-col gap-2.5 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-3.5 sm:p-4 shadow-xl flex-1 min-h-0 justify-between">
        <div className="flex flex-wrap items-center gap-3 bg-[#14082c] px-4 py-2 rounded-xl border border-cyan-400/30 w-full justify-center shrink-0">
          <span className="text-xs sm:text-sm font-extrabold text-slate-200">Test score:</span>
          <input
            type="range"
            min="0"
            max="100"
            value={score}
            onChange={e => setScore(Number(e.target.value))}
            className="w-36 sm:w-44 accent-cyan-400 cursor-pointer"
          />
          <span className="text-xs sm:text-sm font-black text-amber-300 bg-amber-400/10 px-3 py-1 rounded-lg border border-amber-400/30">
            score = {score}
          </span>
          <div className="flex gap-1.5">
            {[92, 65, 30].map(preset => (
              <button
                key={preset}
                onClick={() => setScore(preset)}
                className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-xs font-bold text-slate-200 cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 font-mono text-xs sm:text-sm text-left">
          <div className={`p-2.5 rounded-xl border-2 transition ${
            branch === 'if' ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200 shadow-lg' : 'bg-[#0c0520]/60 border-white/10 text-slate-400'
          }`}>
            <div>if score &gt;= 80: <span className="float-right font-sans font-black">{score >= 80 ? '✅ True' : '❌ False'}</span></div>
            <div className="pl-5">print("🏆 Gold Trophy! Awesome!")</div>
          </div>

          <div className={`p-2.5 rounded-xl border-2 transition ${
            branch === 'elif' ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200 shadow-lg' : 'bg-[#0c0520]/60 border-white/10 text-slate-400'
          }`}>
            <div>elif score &gt;= 50: <span className="float-right font-sans font-black">{branch === 'elif' ? '✅ True' : branch === 'if' ? '⏭️ Skipped' : '❌ False'}</span></div>
            <div className="pl-5">print("⭐ Silver Star! Good job!")</div>
          </div>

          <div className={`p-2.5 rounded-xl border-2 transition ${
            branch === 'else' ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200 shadow-lg' : 'bg-[#0c0520]/60 border-white/10 text-slate-400'
          }`}>
            <div>else: <span className="float-right font-sans font-black">{branch === 'else' ? '✅ Runs!' : '⏭️ Skipped'}</span></div>
            <div className="pl-5">print("💪 Keep Coding! You got this!")</div>
          </div>
        </div>

        <div className="bg-[#070314] border-2 border-emerald-400/50 rounded-2xl p-2.5 text-center font-display font-900 text-emerald-300 text-sm sm:text-lg">
          📺 Output: {reward}
        </div>
      </div>
    );
  }

  if (actIdx === 1) {
    const submitGuess = () => {
      const g = parseInt(guessInput, 10);
      if (Number.isNaN(g) || g < 1 || g > 20) {
        setGuessError('Please enter a whole number from 1 to 20!');
        return;
      }
      setGuessError('');

      let result = 'win';
      let msg = `🎉 You Win! Secret was ${secret}!`;
      if (g < secret) {
        result = 'low';
        msg = `📉 ${g} is Too low! Try a bigger number.`;
      } else if (g > secret) {
        result = 'high';
        msg = `📈 ${g} is Too high! Try a smaller number.`;
      } else {
        narrate(cheer('You cracked the secret number!'), !muted);
        try { confetti({ particleCount: 70, spread: 60, origin: { y: 0.65 } }); } catch {}
      }

      setGuessHistory(h => [...h, { g, result }]);
      setGuessStatus({ result, msg });
      setGuessInput('');
    };

    const resetGame = () => {
      setSecret(Math.floor(Math.random() * 20) + 1);
      setGuessHistory([]);
      setGuessStatus(null);
      setGuessError('');
      setGuessInput('');
    };

    return (
      <div className="flex flex-col gap-3 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-3.5 sm:p-4 shadow-xl flex-1 min-h-0 justify-between">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 flex-1 min-h-0 items-center">
          <CodeSnippetCard
            diagramData={{
              mode: 'code',
              badge: 'Project 4: Guessing Game (1–20)',
              lines: [
                `secret = ???   # Hidden 1 to 20`,
                `guess = int(input("Guess 1-20: "))`,
                `if guess == secret: print("You Win!")`,
                `elif guess < secret: print("Too low!")`,
                `else: print("Too high!")`
              ]
            }}
          />

          <div className="bg-[#070314] border-2 border-purple-400/40 rounded-2xl p-3.5 flex flex-col justify-between h-full min-h-[165px]">
            <div className="flex items-center justify-between text-xs font-black text-slate-300 mb-1.5">
              <span>🎯 Secret Number (1–20)</span>
              <span>Tries: {guessHistory.length}</span>
            </div>

            {guessHistory.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-1.5 justify-center">
                {guessHistory.slice(-6).map((item, idx) => (
                  <span
                    key={idx}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-bold ${
                      item.result === 'win'
                        ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-400/40'
                        : item.result === 'low'
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/30'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                    }`}
                  >
                    {item.g} {item.result === 'win' ? '🎯' : item.result === 'low' ? '↑' : '↓'}
                  </span>
                ))}
              </div>
            )}

            {guessStatus ? (
              <div className={`p-2.5 rounded-xl border-2 text-xs sm:text-sm font-black text-center my-auto ${
                guessStatus.result === 'win'
                  ? 'bg-emerald-950/90 border-emerald-400 text-emerald-300'
                  : 'bg-amber-950/80 border-amber-400/60 text-amber-200'
              }`}>
                {guessStatus.msg}
              </div>
            ) : (
              <p className="text-xs font-mono text-slate-400 my-auto text-center">
                Enter a number from 1 to 20 to test your Python logic!
              </p>
            )}

            {guessError && (
              <p className="text-xs font-bold text-rose-300 text-center mt-1">{guessError}</p>
            )}

            <div className="flex gap-2 mt-2">
              {guessStatus?.result === 'win' ? (
                <button onClick={resetGame} className="btn-gold text-sm py-2 px-5 w-full">
                  🔄 Play New Secret Number
                </button>
              ) : (
                <>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={guessInput}
                    onChange={e => setGuessInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && submitGuess()}
                    placeholder="1–20"
                    className="w-24 bg-[#14082c] border-2 border-cyan-400/70 rounded-xl px-3 py-1.5 text-white font-display font-900 text-center outline-none focus:border-amber-400"
                  />
                  <button onClick={submitGuess} className="btn-gold text-sm py-1.5 px-5 flex-1">
                    Guess 🎯
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Activity 3: Bug Buster
  const currentBug = BUG_CHALLENGES[bugIdx];
  const bugFixed = Boolean(solvedBugs[bugIdx]);
  const solvedCount = Object.keys(solvedBugs).length;

  return (
    <div className="flex flex-col gap-2.5 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-3.5 sm:p-4 shadow-xl flex-1 min-h-0 justify-between">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-3.5 py-2 rounded-xl border border-cyan-400/30 shrink-0">
        <span className="text-xs sm:text-sm font-black text-amber-300">
          {currentBug.title} ({solvedCount}/3 Fixed)
        </span>
        <div className="flex gap-1.5">
          {BUG_CHALLENGES.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setBugIdx(i);
                setBugError(false);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer ${
                bugIdx === i
                  ? 'bg-cyan-400 text-slate-950'
                  : solvedBugs[i]
                  ? 'bg-emerald-900/80 text-emerald-200 border border-emerald-400/40'
                  : 'bg-white/10 text-white'
              }`}
            >
              {solvedBugs[i] ? '✓ ' : ''}Bug {i + 1}
            </button>
          ))}
        </div>
      </div>

      <CodeSnippetCard
        diagramData={{
          mode: 'code',
          badge: bugFixed ? '✅ Fixed & Running!' : '🐛 Broken Code',
          lines: bugFixed ? currentBug.fixed : currentBug.broken,
          ioOutput: bugFixed ? currentBug.output : undefined
        }}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 shrink-0">
        {currentBug.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => {
              if (opt.correct) {
                setSolvedBugs(prev => ({ ...prev, [bugIdx]: true }));
                setBugError(false);
                narrate(cheer('Bug squashed! Your program runs smoothly now!'), !muted);
              } else {
                setBugError(true);
              }
            }}
            className={`py-2 px-3 rounded-xl border-2 text-xs font-black transition cursor-pointer ${
              bugFixed && opt.correct
                ? 'bg-emerald-600 border-emerald-300 text-white'
                : 'bg-[#14082c] border-purple-400/40 text-white hover:border-cyan-400'
            }`}
          >
            🔧 {opt.label}
          </button>
        ))}
      </div>

      {bugFixed && bugIdx < BUG_CHALLENGES.length - 1 ? (
        <button
          onClick={() => {
            setBugIdx(i => i + 1);
            setBugError(false);
          }}
          className="text-xs font-black text-cyan-300 hover:text-cyan-200 underline cursor-pointer self-center"
        >
          Try Bug {bugIdx + 2} →
        </button>
      ) : bugError && !bugFixed ? (
        <p className="text-xs font-bold text-rose-300 text-center">
          Not that fix! Look carefully at the syntax and try another option.
        </p>
      ) : null}
    </div>
  );
}
