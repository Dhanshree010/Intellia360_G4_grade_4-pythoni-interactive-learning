import React from 'react';

function highlightLine(line) {
  const trimmed = line.trim();
  if (trimmed.startsWith('#')) {
    return <span className="text-slate-400 italic">{line}</span>;
  }

  const tokenRegex = /("[^"]*"|'[^']*'|\b(?:print|input|int|str|float|if|elif|else|True|False)\b|\b\d+(?:\.\d+)?\b)/g;
  const parts = line.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;
    if ((part.startsWith('"') && part.endsWith('"')) || (part.startsWith("'") && part.endsWith("'"))) {
      return <span key={idx} className="text-emerald-300">{part}</span>;
    }
    if (['print', 'input', 'int', 'str', 'float'].includes(part)) {
      return <span key={idx} className="text-cyan-300 font-bold">{part}</span>;
    }
    if (['if', 'elif', 'else'].includes(part)) {
      return <span key={idx} className="text-purple-300 font-bold">{part}</span>;
    }
    if (['True', 'False'].includes(part)) {
      return <span key={idx} className="text-amber-300 font-bold">{part}</span>;
    }
    if (/^\d+(?:\.\d+)?$/.test(part)) {
      return <span key={idx} className="text-amber-300">{part}</span>;
    }
    return <span key={idx} className="text-slate-100">{part}</span>;
  });
}

export function CodeSnippetCard({ diagramData, selectedHotspotId, onSelectHotspot, disabled }) {
  if (!diagramData) return null;

  const {
    mode = 'code',
    lines = [],
    boxes = [],
    ioInput,
    ioOutput,
    badge,
    imageSrc,
    hotspots = []
  } = diagramData;

  if (mode === 'image_select' && imageSrc) {
    return (
      <div className="flex flex-col items-center gap-1.5 my-1 w-full">
        {badge && (
          <span className="text-[11px] font-black text-cyan-300 bg-cyan-950/80 px-3 py-0.5 rounded-full border border-cyan-400/35">
            👆 {badge}
          </span>
        )}
        <div className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-2xl overflow-hidden border-2 border-cyan-400/45 shadow-[0_0_24px_rgba(56,189,248,0.25)] shrink-0 select-none">
          <img
            src={imageSrc}
            alt={badge || 'Interactive Python Visual'}
            className="w-full h-full object-cover pointer-events-none"
          />
          {hotspots.map(spot => {
            const isSelected = selectedHotspotId === spot.id;
            return (
              <button
                key={spot.id}
                type="button"
                disabled={disabled}
                onClick={() => onSelectHotspot && onSelectHotspot(spot)}
                title={spot.label}
                aria-label={spot.label}
                style={{
                  left: spot.left,
                  top: spot.top,
                  width: spot.width,
                  height: spot.height
                }}
                className={`absolute rounded-xl transition-all duration-200 cursor-pointer flex items-end justify-end p-1 ${
                  isSelected
                    ? 'border-3 border-amber-400 bg-amber-400/20 shadow-[0_0_18px_rgba(250,204,21,0.85)]'
                    : 'border-2 border-transparent hover:border-cyan-300/90 hover:bg-cyan-400/15'
                } ${disabled ? 'cursor-default' : ''}`}
              >
                {isSelected && (
                  <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-1.5 py-0.5 rounded-md shadow">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (mode === 'boxes') {
    return (
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 my-2 w-full">
        {boxes.map((box, idx) => (
          <div
            key={idx}
            className="bg-[#160a38] border-2 border-cyan-400/50 rounded-2xl px-4 py-2.5 flex flex-col items-center min-w-[110px] shadow-[0_0_18px_rgba(56,189,248,0.2)]"
          >
            <span className="text-[11px] uppercase tracking-wider font-black text-cyan-300 mb-1">
              📦 {box.name}
            </span>
            <span className="font-mono font-bold text-base sm:text-lg text-amber-300">
              {box.value}
            </span>
            {box.type && (
              <span className="text-[11px] font-bold text-purple-300 bg-purple-950/80 px-2 py-0.5 rounded-full mt-1 border border-purple-400/30">
                {box.type}
              </span>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl bg-[#070314] border-2 border-cyan-400/35 rounded-2xl p-3 sm:p-4 text-left shadow-[0_0_24px_rgba(56,189,248,0.16)] my-1">
      <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 font-mono text-[11px] text-slate-400 font-bold">program.py</span>
        </div>
        {badge && (
          <span className="text-[11px] font-bold text-cyan-300 bg-cyan-950/70 px-2.5 py-0.5 rounded-full border border-cyan-400/30">
            {badge}
          </span>
        )}
      </div>

      <pre className="font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto m-0">
        {lines.map((line, i) => (
          <div key={i} className="flex gap-3">
            <span className="text-slate-500 select-none w-4 text-right shrink-0">{i + 1}</span>
            <span className="whitespace-pre">{highlightLine(line)}</span>
          </div>
        ))}
      </pre>

      {(ioInput || ioOutput) && (
        <div className="mt-2 pt-2 border-t border-white/10 flex flex-wrap gap-3 font-mono text-xs">
          {ioInput && (
            <span className="text-amber-300 bg-amber-950/50 border border-amber-400/30 px-2.5 py-1 rounded-lg">
              ⌨️ User types: <strong>{ioInput}</strong>
            </span>
          )}
          {ioOutput && (
            <span className="text-emerald-300 bg-emerald-950/50 border border-emerald-400/30 px-2.5 py-1 rounded-lg">
              📺 Output: <strong>{ioOutput}</strong>
            </span>
          )}
        </div>
      )}
    </div>
  );
}
