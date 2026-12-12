import React, { useState, useCallback } from 'react';
import { setMuted, stopNarration } from './utils/audio.js';
import { TopNav } from './components/TopNav.jsx';
import { IntroModal } from './stages/IntroPhase.jsx';
import { WonderPhase } from './stages/WonderPhase.jsx';
import { StoryPhase } from './stages/StoryPhase.jsx';
import { SimulatePhase } from './stages/SimulatePhase.jsx';
import { PracticeWorldSelect, PracticeQuiz } from './stages/PracticePhase.jsx';
import { ReflectPhase, CelebrationScreen } from './stages/ReflectPhase.jsx';

export function App() {
  const [phase, setPhase] = useState('intro');
  const [muted, setMutedState] = useState(false);
  const [xp, setXp] = useState(0);
  const [worldResults, setWorldResults] = useState(Array(10).fill(null));
  const [activeWorld, setActiveWorld] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [done, setDone] = useState(false);
  const [storySlideInfo, setStorySlideInfo] = useState(null);
  const [visitedPhases, setVisitedPhases] = useState({
    wonder: false,
    story: false,
    simulate: false
  });

  const completed = {
    wonder: visitedPhases.wonder || (!['intro', 'wonder'].includes(phase)),
    story: visitedPhases.story || (!['intro', 'wonder', 'story'].includes(phase)),
    simulate: visitedPhases.simulate || (!['intro', 'wonder', 'story', 'simulate'].includes(phase)),
    practice: worldResults.some(r => r != null && r > 0),
    reflect: done
  };

  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);

  const toggleMute = () => {
    setMutedState(m => {
      const next = !m;
      setMuted(next);
      return next;
    });
  };

  const resetProgress = () => {
    stopNarration();
    setXp(0);
    setWorldResults(Array(10).fill(null));
    setBestStreak(0);
    setDone(false);
    setStorySlideInfo(null);
    setActiveWorld(0);
    setVisitedPhases({ wonder: false, story: false, simulate: false });
  };

  const reset = () => {
    resetProgress();
    setPhase('intro');
  };

  const goPhase = (key) => {
    stopNarration();
    if (key !== 'story') setStorySlideInfo(null);
    setDone(false);
    if (key === 'practice') {
      setPhase('practice-worlds');
    } else {
      setPhase(key);
    }
  };

  const finishQuiz = (idx, starsEarned) => {
    stopNarration();
    if (starsEarned != null) {
      setWorldResults(prev => {
        const next = [...prev];
        next[idx] = Math.max(next[idx] || 0, starsEarned);
        return next;
      });
      setBestStreak(b => Math.max(b, starsEarned));
    }
    setPhase('practice-worlds');
  };

  const handleSlideChange = useCallback((current, total) => {
    setStorySlideInfo({ current, total });
  }, []);

  const mainPadding =
    phase === 'intro'
      ? ''
      : phase === 'story' && !done
      ? 'pt-24 sm:pt-24'
      : 'pt-16 sm:pt-20';

  return (
    <div className="app-container w-screen h-screen">
      {phase !== 'intro' && (
        <TopNav
          phase={phase === 'practice-quiz' || phase === 'practice-worlds' ? 'practice' : phase}
          completed={completed}
          muted={muted}
          onToggleMute={toggleMute}
          onHome={() => {
            resetProgress();
            setPhase('intro');
          }}
          onGoPhase={goPhase}
          slideInfo={phase === 'story' && !done ? storySlideInfo : null}
        />
      )}

      <main className={`flex-1 min-h-0 flex flex-col relative overflow-hidden ${mainPadding}`}>
        {phase === 'intro' && (
          <IntroModal
            onBegin={() => {
              resetProgress();
              setPhase('wonder');
            }}
          />
        )}

        {phase === 'wonder' && (
          <WonderPhase
            muted={muted}
            onNext={() => {
              stopNarration();
              setVisitedPhases(v => ({ ...v, wonder: true }));
              setPhase('story');
            }}
          />
        )}

        {phase === 'story' && (
          <StoryPhase
            muted={muted}
            onSlideChange={handleSlideChange}
            onDone={() => {
              stopNarration();
              setStorySlideInfo(null);
              setVisitedPhases(v => ({ ...v, story: true }));
              setPhase('simulate');
            }}
          />
        )}

        {phase === 'simulate' && (
          <SimulatePhase
            muted={muted}
            onNext={() => {
              stopNarration();
              setVisitedPhases(v => ({ ...v, simulate: true }));
              setPhase('practice-worlds');
            }}
          />
        )}

        {phase === 'practice-worlds' && !done && (
          <PracticeWorldSelect
            worldResults={worldResults}
            onPlay={i => {
              stopNarration();
              setActiveWorld(i);
              setPhase('practice-quiz');
            }}
            onGoReflect={() => {
              stopNarration();
              setPhase('reflect');
            }}
          />
        )}

        {phase === 'practice-quiz' && (
          <PracticeQuiz
            worldIndex={activeWorld}
            muted={muted}
            addXp={n => setXp(x => x + n)}
            onFinish={finishQuiz}
          />
        )}

        {phase === 'reflect' && !done && (
          <ReflectPhase
            xp={xp}
            stars={totalStars}
            bestStreak={bestStreak}
            worldResults={worldResults}
            muted={muted}
            onComplete={() => {
              stopNarration();
              setDone(true);
            }}
          />
        )}

        {done && (
          <CelebrationScreen
            xp={xp}
            stars={totalStars}
            onRestart={reset}
          />
        )}
      </main>
    </div>
  );
}
