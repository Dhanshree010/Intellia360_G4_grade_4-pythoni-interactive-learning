import React, { useState } from 'react';
import { CodeSnippetCard } from '../CodeSnippetCard.jsx';
import { narrate, cheer } from '../../utils/audio.js';

export function Station2MathIntro({ actIdx, muted }) {
  // Activity 1: Project 2 — Personal Introduction Program
  const [introName, setIntroName] = useState('Leo');
  const [introAgeStr, setIntroAgeStr] = useState('9');
  const [introHobby, setIntroHobby] = useState('robotics');
  const [introRan, setIntroRan] = useState(false);

  // Activity 2: Project 3 — Simple Calculator
  const [num1Str, setNum1Str] = useState('12');
  const [num2Str, setNum2Str] = useState('4');
  const [op, setOp] = useState('+');

  // Activity 3: String Joining vs Number Math
  const [strA, setStrA] = useState('5');
  const [strB, setStrB] = useState('3');
  const [useIntCast, setUseIntCast] = useState(false);

  if (actIdx === 0) {
    const parsedAge = parseInt(introAgeStr, 10);
    const validAge = !Number.isNaN(parsedAge) && parsedAge >= 1 && parsedAge <= 99;
    const displayAge = validAge ? parsedAge : 9;

    return (
      <div className="flex flex-col gap-3 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-3.5 sm:p-4 shadow-xl flex-1 min-h-0 justify-between">
        <div className="grid grid-cols-3 gap-2 bg-[#14082c] p-2.5 rounded-xl border border-cyan-400/30 shrink-0">
          <div className="flex flex-col text-left">
            <label className="text-[11px] font-black text-cyan-300">name (str)</label>
            <input
              type="text"
              value={introName}
              maxLength={16}
              onChange={e => { setIntroName(e.target.value); setIntroRan(false); }}
              className="bg-[#070314] border border-white/20 rounded-lg px-2.5 py-1.5 text-white text-xs sm:text-sm font-bold outline-none focus:border-amber-400"
            />
          </div>
          <div className="flex flex-col text-left">
            <label className="text-[11px] font-black text-cyan-300">age (int)</label>
            <input
              type="number"
              min="1"
              max="99"
              value={introAgeStr}
              onChange={e => { setIntroAgeStr(e.target.value); setIntroRan(false); }}
              className="bg-[#070314] border border-white/20 rounded-lg px-2.5 py-1.5 text-white text-xs sm:text-sm font-bold outline-none focus:border-amber-400"
            />
          </div>
          <div className="flex flex-col text-left">
            <label className="text-[11px] font-black text-cyan-300">hobby (str)</label>
            <input
              type="text"
              value={introHobby}
              maxLength={18}
              onChange={e => { setIntroHobby(e.target.value); setIntroRan(false); }}
              className="bg-[#070314] border border-white/20 rounded-lg px-2.5 py-1.5 text-white text-xs sm:text-sm font-bold outline-none focus:border-amber-400"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 flex-1 min-h-0 items-center">
          <CodeSnippetCard
            diagramData={{
              mode: 'code',
              badge: 'Project 2: Personal Intro',
              lines: [
                `name = "${(introName || 'Coder').replace(/"/g, "'")}"`,
                `age = ${displayAge}`,
                `hobby = "${(introHobby || 'coding').replace(/"/g, "'")}"`,
                `print("Hi! I am", name, "and I am", age)`,
                `print("Next year I turn", age + 1, "and love", hobby)`
              ]
            }}
          />

          <div className="bg-[#070314] border-2 border-emerald-400/40 rounded-2xl p-3.5 flex flex-col justify-between h-full min-h-[145px] text-left">
            <span className="text-xs font-mono text-slate-400 border-b border-white/10 pb-1">
              📺 Program Output
            </span>
            {!validAge ? (
              <p className="font-mono text-xs text-amber-300 my-auto">
                Enter an age from 1 to 99 to run the program!
              </p>
            ) : introRan ? (
              <div className="font-mono text-xs sm:text-sm text-emerald-300 font-bold space-y-1.5 my-auto py-2 fade-in-up">
                <p>&gt; Hi! I am {introName.trim() || 'Coder'} and I am {displayAge}</p>
                <p>&gt; Next year I turn {displayAge + 1} and love {introHobby.trim() || 'coding'}</p>
              </div>
            ) : (
              <p className="font-mono text-xs text-slate-500 my-auto">
                Fill your details above and click Run Intro Program!
              </p>
            )}
            <button
              disabled={!validAge}
              onClick={() => {
                setIntroRan(true);
                narrate(cheer('Awesome! Your Python code ran cleanly!'), !muted);
              }}
              className="btn-gold text-sm py-2 px-5 w-full disabled:opacity-40"
            >
              ▶ Run Intro Program
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (actIdx === 1) {
    const n1 = parseFloat(num1Str);
    const n2 = parseFloat(num2Str);
    const validNums = !Number.isNaN(n1) && !Number.isNaN(n2);

    let calcResult = '';
    let isDivZero = false;
    if (!validNums) {
      calcResult = 'Enter both numbers above!';
    } else if (op === '+') calcResult = Number((n1 + n2).toFixed(2));
    else if (op === '-') calcResult = Number((n1 - n2).toFixed(2));
    else if (op === '*') calcResult = Number((n1 * n2).toFixed(2));
    else if (op === '/') {
      if (n2 === 0) {
        isDivZero = true;
        calcResult = 'Error: Cannot divide by 0!';
      } else {
        calcResult = Number((n1 / n2).toFixed(2));
      }
    }

    return (
      <div className="flex flex-col gap-3 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-3.5 sm:p-4 shadow-xl flex-1 min-h-0 justify-between">
        <div className="flex flex-wrap items-center justify-center gap-3 bg-[#14082c] px-4 py-2 rounded-xl border border-cyan-400/30 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-cyan-300">num1:</span>
            <input
              type="number"
              value={num1Str}
              onChange={e => setNum1Str(e.target.value)}
              className="w-20 bg-[#070314] border border-white/25 rounded-lg px-2 py-1 text-center font-mono font-bold text-amber-300 outline-none focus:border-cyan-400"
            />
          </div>

          <div className="flex items-center gap-1.5">
            {['+', '-', '*', '/'].map(sym => (
              <button
                key={sym}
                onClick={() => setOp(sym)}
                className={`w-9 h-9 rounded-lg font-mono font-black text-base transition cursor-pointer ${
                  op === sym ? 'bg-amber-400 text-slate-950 scale-105 shadow-md' : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {sym}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-cyan-300">num2:</span>
            <input
              type="number"
              value={num2Str}
              onChange={e => setNum2Str(e.target.value)}
              className="w-20 bg-[#070314] border border-white/25 rounded-lg px-2 py-1 text-center font-mono font-bold text-amber-300 outline-none focus:border-cyan-400"
            />
          </div>
        </div>

        <CodeSnippetCard
          diagramData={{
            mode: 'code',
            badge: 'Project 3: Simple Calculator',
            lines: [
              `num1 = ${validNums ? n1 : 0}`,
              `num2 = ${validNums ? n2 : 0}`,
              isDivZero
                ? `if num2 == 0: print("Cannot divide by 0!")`
                : `result = num1 ${op} num2`,
              `print("Answer:", ${isDivZero ? '"Safe stop!"' : 'result'})`
            ]
          }}
        />

        <div className={`w-full border-2 p-3 rounded-2xl text-center font-display font-900 text-base sm:text-xl shadow-lg ${
          isDivZero || !validNums
            ? 'bg-rose-950/90 border-rose-400/60 text-rose-300'
            : 'bg-amber-400/20 border-amber-400/60 text-amber-300'
        }`}>
          {!validNums || isDivZero ? calcResult : `${n1} ${op} ${n2} = ${calcResult}`}
        </div>
      </div>
    );
  }

  // Activity 3: String Joining vs Number Math
  const cleanA = strA.trim() || '0';
  const cleanB = strB.trim() || '0';
  const nA = Number(cleanA);
  const nB = Number(cleanB);
  const joinedOutput = `"${cleanA}${cleanB}"`;
  const mathOutput = Number.isNaN(nA + nB) ? 0 : nA + nB;

  return (
    <div className="flex flex-col gap-3 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-3.5 sm:p-4 shadow-xl flex-1 min-h-0 justify-between">
      <div className="flex flex-wrap items-center justify-center gap-3 bg-[#14082c] px-4 py-2 rounded-xl border border-cyan-400/30 shrink-0">
        <label className="text-xs font-black text-slate-200 flex items-center gap-1.5">
          a:
          <input
            type="number"
            value={strA}
            onChange={e => setStrA(e.target.value)}
            className="w-16 bg-[#070314] border border-white/25 rounded-lg px-2 py-1 text-center font-mono text-amber-300 font-bold"
          />
        </label>
        <label className="text-xs font-black text-slate-200 flex items-center gap-1.5">
          b:
          <input
            type="number"
            value={strB}
            onChange={e => setStrB(e.target.value)}
            className="w-16 bg-[#070314] border border-white/25 rounded-lg px-2 py-1 text-center font-mono text-amber-300 font-bold"
          />
        </label>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setUseIntCast(false)}
            className={`px-3 py-1.5 rounded-xl text-xs font-black cursor-pointer transition ${
              !useIntCast ? 'bg-rose-500 text-white shadow-md' : 'bg-white/10 text-slate-300'
            }`}
          >
            input() only (str)
          </button>
          <button
            onClick={() => setUseIntCast(true)}
            className={`px-3 py-1.5 rounded-xl text-xs font-black cursor-pointer transition ${
              useIntCast ? 'bg-emerald-500 text-slate-950 shadow-md' : 'bg-white/10 text-slate-300'
            }`}
          >
            int(input()) (int)
          </button>
        </div>
      </div>

      <CodeSnippetCard
        diagramData={{
          mode: 'code',
          badge: useIntCast ? 'Real Number Math' : 'Text Joining',
          lines: useIntCast
            ? [
                `a = int(input("First number: "))  # ${nA}`,
                `b = int(input("Second number: ")) # ${nB}`,
                `print(a + b)`
              ]
            : [
                `a = input("First number: ")       # "${cleanA}"`,
                `b = input("Second number: ")      # "${cleanB}"`,
                `print(a + b)`
              ]
        }}
      />

      <div className={`p-3 rounded-2xl border-2 text-center font-display font-900 text-sm sm:text-lg ${
        useIntCast
          ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-300'
          : 'bg-amber-950/90 border-amber-400/60 text-amber-300'
      }`}>
        {useIntCast
          ? `✅ Real Math: ${nA} + ${nB} = ${mathOutput}`
          : `🔤 Text Joined: "${cleanA}" + "${cleanB}" = ${joinedOutput} (Toggle int() to add numbers!)`}
      </div>
    </div>
  );
}
