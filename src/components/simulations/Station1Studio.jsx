import React, { useState } from 'react';
import { CodeSnippetCard } from '../CodeSnippetCard.jsx';
import { narrate, cheer } from '../../utils/audio.js';

const IDE_HOTSPOTS = [
  { id: 'file', label: 'File Tab (game.py)', left: '11%', top: '26%', width: '38%', height: '20%', info: 'Python files end with .py (like game.py)!' },
  { id: 'run', label: 'Run Button (▶ RUN)', left: '51%', top: '26%', width: '38%', height: '20%', info: 'Click RUN to execute your code top to bottom!' },
  { id: 'editor', label: 'Code Editor', left: '11%', top: '47%', width: '38%', height: '28%', info: 'You type Python commands like print("Hi!") here.' },
  { id: 'output', label: 'Output Console', left: '51%', top: '47%', width: '38%', height: '28%', info: 'Your program prints its results in the Output Console!' }
];

const DESK_ITEMS = [
  {
    id: 'maya',
    name: 'player',
    val: '"Maya"',
    type: 'str (string)',
    note: 'Quotes make "Maya" a text string (str)!',
    label: 'Nametag "Maya"',
    left: '6%',
    top: '18%',
    width: '42%',
    height: '34%'
  },
  {
    id: 'ten',
    name: 'score',
    val: '10',
    type: 'int (integer)',
    note: 'Whole numbers without quotes are integers (int)!',
    label: 'Trophy 10',
    left: '52%',
    top: '18%',
    width: '42%',
    height: '34%'
  },
  {
    id: 'timer',
    name: 'time_sec',
    val: '9.5',
    type: 'float (decimal)',
    note: 'Numbers with a decimal point like 9.5 are floats!',
    label: 'Stopwatch 9.5',
    left: '6%',
    top: '55%',
    width: '42%',
    height: '36%'
  },
  {
    id: 'flag',
    name: 'power_on',
    val: 'True',
    type: 'bool (boolean)',
    note: 'True or False switches are booleans (bool)!',
    label: 'Switch True',
    left: '52%',
    top: '55%',
    width: '42%',
    height: '36%'
  }
];

export function Station1Studio({ actIdx, muted }) {
  // Activity 1: Online IDE print() runner + clickable IDE anatomy
  const [printMsg, setPrintMsg] = useState('Hello, Python!');
  const [ideOutput, setIdeOutput] = useState(null);
  const [showIdeImage, setShowIdeImage] = useState(false);
  const [selectedIdePart, setSelectedIdePart] = useState('editor');

  // Activity 2: Project 1 — Greeting Bot
  const [botStep, setBotStep] = useState(0);
  const [botName, setBotName] = useState('');
  const [botMood, setBotMood] = useState('');
  const [tempInput, setTempInput] = useState('');

  // Activity 3: Variable Box & Data Type Lab + clickable desk image
  const [selectedDeskId, setSelectedDeskId] = useState('maya');
  const [customVal, setCustomVal] = useState('"Maya"');

  const detectType = (raw) => {
    const v = raw.trim();
    if (!v) return { type: 'empty', note: 'Type a value or click an item on the desk!' };
    if ((v.startsWith('"') && v.endsWith('"') && v.length >= 2) || (v.startsWith("'") && v.endsWith("'") && v.length >= 2)) {
      return { type: 'str (string)', note: 'Anything inside quotes is text (str)!' };
    }
    if (v === 'True' || v === 'False') {
      return { type: 'bool (boolean)', note: 'True or False is a boolean (bool)!' };
    }
    if (/^-?\d+$/.test(v)) {
      return { type: 'int (integer)', note: 'Whole numbers are integers (int)!' };
    }
    if (/^-?\d+\.\d+$/.test(v)) {
      return { type: 'float (decimal)', note: 'Numbers with decimals are floats!' };
    }
    return { type: 'SyntaxError', note: 'Text needs matching quotes like "Maya"!' };
  };

  if (actIdx === 0) {
    const safeMsg = printMsg.replace(/"/g, "'");
    const activeIdeSpot = IDE_HOTSPOTS.find(h => h.id === selectedIdePart) || IDE_HOTSPOTS[2];

    return (
      <div className="flex flex-col gap-3 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-3.5 sm:p-4 shadow-xl flex-1 min-h-0 justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-3 py-2 rounded-xl border border-cyan-400/30 shrink-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-extrabold text-slate-200 mr-1">Quick Text:</span>
            {['Hello, Python!', 'Coding is awesome!', 'PyBot says Hi!'].map(preset => (
              <button
                key={preset}
                onClick={() => {
                  setPrintMsg(preset);
                  setIdeOutput(null);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-black transition cursor-pointer ${
                  printMsg === preset ? 'bg-cyan-400 text-slate-950' : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowIdeImage(v => !v)}
            className="px-3 py-1 rounded-lg text-xs font-black bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-200 cursor-pointer transition"
          >
            {showIdeImage ? '💻 Back to Live Editor' : '🖼️ Click IDE Parts'}
          </button>
        </div>

        {showIdeImage ? (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 flex-1 min-h-0">
            <CodeSnippetCard
              diagramData={{
                mode: 'image_select',
                badge: 'Click any part on the IDE screen!',
                imageSrc: '/assets/images/ide_anatomy.jpg',
                hotspots: IDE_HOTSPOTS
              }}
              selectedHotspotId={selectedIdePart}
              onSelectHotspot={spot => {
                setSelectedIdePart(spot.id);
                if (spot.id === 'run') {
                  setIdeOutput(safeMsg || '(blank line)');
                  narrate(cheer('Awesome! Your Python code ran cleanly!'), !muted);
                }
              }}
            />
            <div className="flex flex-col gap-2 text-left max-w-xs">
              <div className="bg-[#14082c] border-2 border-cyan-400/50 rounded-2xl p-3.5">
                <p className="text-xs uppercase font-black text-cyan-300">Selected IDE Zone</p>
                <p className="font-display font-900 text-lg text-amber-300 mt-0.5">{activeIdeSpot.label}</p>
                <p className="text-xs sm:text-sm font-bold text-slate-200 mt-1.5">{activeIdeSpot.info}</p>
              </div>
              {ideOutput !== null && (
                <div className="bg-emerald-950/80 border border-emerald-400/50 rounded-xl p-2.5 font-mono text-xs text-emerald-300 font-bold">
                  ▶ Output: {ideOutput}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 flex-1 min-h-0 items-center">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-black text-cyan-300 uppercase tracking-wider text-left">
                Edit message inside print():
              </label>
              <input
                type="text"
                value={printMsg}
                maxLength={36}
                onChange={e => {
                  setPrintMsg(e.target.value);
                  setIdeOutput(null);
                }}
                placeholder="Type a message..."
                className="bg-[#14082c] border-2 border-cyan-400/60 rounded-xl px-3.5 py-2 text-white font-mono text-sm outline-none focus:border-amber-400"
              />
              <CodeSnippetCard
                diagramData={{
                  mode: 'code',
                  badge: 'Online IDE Editor',
                  lines: [`# Your first Python program`, `print("${safeMsg}")`]
                }}
              />
            </div>

            <div className="bg-[#070314] border-2 border-emerald-400/40 rounded-2xl p-3.5 flex flex-col justify-between h-full min-h-[140px]">
              <div className="text-xs font-mono text-slate-400 border-b border-white/10 pb-1.5 flex justify-between items-center">
                <span>📺 IDE Output Console</span>
                <button
                  onClick={() => setIdeOutput(null)}
                  className="text-[11px] text-slate-300 hover:text-white bg-white/10 px-2 py-0.5 rounded cursor-pointer"
                >
                  Clear
                </button>
              </div>
              <div className="my-auto font-mono text-base sm:text-xl text-emerald-300 font-bold text-left py-2">
                {ideOutput !== null ? `> ${ideOutput}` : <span className="text-slate-500 text-sm">Click "Run Code" to see output...</span>}
              </div>
              <button
                onClick={() => {
                  setIdeOutput(safeMsg || '(blank line)');
                  narrate(cheer('Awesome! Your Python code ran cleanly!'), !muted);
                }}
                className="btn-gold text-sm py-2 px-5 w-full"
              >
                ▶ Run Code
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (actIdx === 1) {
    const submitBotStep = (val) => {
      const cleaned = val.trim();
      if (!cleaned) return;
      if (botStep === 0) {
        setBotName(cleaned);
        setBotStep(1);
        setTempInput('');
      } else if (botStep === 1) {
        setBotMood(cleaned);
        setBotStep(2);
        setTempInput('');
        narrate(cheer('Great job! Greeting Bot talked right back to you!'), !muted);
      }
    };

    const resetBot = () => {
      setBotStep(0);
      setBotName('');
      setBotMood('');
      setTempInput('');
    };

    return (
      <div className="flex flex-col gap-3 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-3.5 sm:p-4 shadow-xl flex-1 min-h-0 justify-between">
        <div className="flex items-center justify-center gap-2 text-xs font-black shrink-0">
          {['1. Ask Name', '2. Ask Mood', '3. Bot Replies!'].map((label, idx) => (
            <span
              key={label}
              className={`px-3 py-1 rounded-full border ${
                botStep === idx
                  ? 'bg-cyan-400 text-slate-950 border-cyan-200'
                  : botStep > idx
                  ? 'bg-emerald-950 text-emerald-300 border-emerald-400/50'
                  : 'bg-white/5 text-slate-400 border-white/10'
              }`}
            >
              {botStep > idx ? '✓ ' : ''}{label}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 flex-1 min-h-0 items-center">
          <div className="flex flex-col gap-2">
            <CodeSnippetCard
              diagramData={{
                mode: 'code',
                badge: 'Project 1: Greeting Bot',
                lines: [
                  `name = input("What is your name? ")`,
                  `mood = input("How are you today? ")`,
                  `print("Hi " + name + "! Glad you feel " + mood + "!")`
                ]
              }}
            />
            <div className="flex gap-2 justify-center flex-wrap">
              <div className="bg-[#14082c] border border-cyan-400/40 rounded-xl px-3 py-1 text-xs font-mono">
                📦 name = <span className="text-amber-300 font-bold">{botName ? `"${botName}"` : 'waiting...'}</span>
              </div>
              <div className="bg-[#14082c] border border-cyan-400/40 rounded-xl px-3 py-1 text-xs font-mono">
                📦 mood = <span className="text-amber-300 font-bold">{botMood ? `"${botMood}"` : 'waiting...'}</span>
              </div>
            </div>
          </div>

          <div className="bg-[#070314] border-2 border-purple-400/40 rounded-2xl p-3.5 flex flex-col justify-between h-full min-h-[165px] text-left font-mono text-xs sm:text-sm">
            <div className="flex flex-col gap-1.5 overflow-y-auto">
              <p className="text-cyan-300">🤖 Bot: What is your name?</p>
              {botName && <p className="text-amber-300">&gt; You typed: {botName}</p>}
              {botStep >= 1 && <p className="text-cyan-300">🤖 Bot: How are you today?</p>}
              {botMood && <p className="text-amber-300">&gt; You typed: {botMood}</p>}
              {botStep === 2 && (
                <div className="mt-1 bg-emerald-950/70 border border-emerald-400/50 rounded-xl p-2.5 text-emerald-300 font-bold">
                  🎉 Hi {botName}! Glad you feel {botMood}!
                </div>
              )}
            </div>

            {botStep < 2 ? (
              <div className="flex flex-col gap-2 mt-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={tempInput}
                    onChange={e => setTempInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && submitBotStep(tempInput)}
                    placeholder={botStep === 0 ? 'Type your name (e.g. Maya)' : 'Type mood (e.g. excited)'}
                    className="flex-1 bg-[#14082c] border-2 border-cyan-400/60 rounded-xl px-3 py-1.5 text-white outline-none focus:border-amber-400 text-xs sm:text-sm"
                  />
                  <button
                    onClick={() => submitBotStep(tempInput)}
                    className="btn-gold text-xs sm:text-sm px-4 py-1.5"
                  >
                    Send
                  </button>
                </div>
                <div className="flex gap-1.5 flex-wrap">
                  {(botStep === 0 ? ['Maya', 'Leo', 'Sam'] : ['happy', 'curious', 'super']).map(chip => (
                    <button
                      key={chip}
                      onClick={() => submitBotStep(chip)}
                      className="text-xs bg-white/10 hover:bg-white/20 text-slate-200 px-2.5 py-1 rounded-lg cursor-pointer"
                    >
                      Try "{chip}"
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <button
                onClick={resetBot}
                className="btn-secondary text-xs sm:text-sm py-2 px-4 mt-2 w-full"
              >
                🔄 Run Greeting Bot Again
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Activity 3: Variable Box & Data Type Lab with interactive anime Desk image
  const activeDeskItem = DESK_ITEMS.find(d => d.id === selectedDeskId) || DESK_ITEMS[0];
  const detected = detectType(customVal);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-3.5 sm:p-4 shadow-xl flex-1 min-h-0">
      <CodeSnippetCard
        diagramData={{
          mode: 'image_select',
          badge: 'Click an item on PyBot’s Variable Desk!',
          imageSrc: '/assets/images/desk_variables.jpg',
          hotspots: DESK_ITEMS
        }}
        selectedHotspotId={selectedDeskId}
        onSelectHotspot={spot => {
          setSelectedDeskId(spot.id);
          setCustomVal(spot.val);
        }}
      />

      <div className="flex flex-col gap-2.5 items-center sm:items-start text-left max-w-sm w-full">
        <div className="bg-[#14082c] border-2 border-amber-400/60 rounded-2xl p-3.5 flex flex-col items-center w-full shadow-xl">
          <span className="text-xs uppercase font-black text-cyan-300 mb-1">
            📦 Variable: {activeDeskItem.name} (or edit value!)
          </span>
          <input
            type="text"
            value={customVal}
            onChange={e => setCustomVal(e.target.value)}
            className="bg-[#070314] border border-white/20 rounded-xl px-3 py-1.5 font-mono text-lg sm:text-xl text-amber-300 font-bold text-center w-full outline-none focus:border-cyan-400"
          />
          <span className={`mt-2 px-3 py-1 rounded-full text-xs font-black ${
            detected.type === 'SyntaxError'
              ? 'bg-rose-950 text-rose-300 border border-rose-400/50'
              : 'bg-purple-950 text-purple-200 border border-purple-400/50'
          }`}>
            Type: {detected.type}
          </span>
        </div>

        <div className="bg-[#070314] border border-white/15 rounded-xl p-2.5 font-mono text-xs text-slate-100 w-full">
          <span className="text-slate-400"># Python Assignment</span>
          <div className="text-cyan-300 mt-0.5">{activeDeskItem.name} = {customVal || '""'}</div>
        </div>

        <p className="text-xs font-extrabold text-amber-200 bg-amber-950/50 border border-amber-400/30 rounded-xl p-2.5 w-full">
          💡 {detected.note}
        </p>
      </div>
    </div>
  );
}
