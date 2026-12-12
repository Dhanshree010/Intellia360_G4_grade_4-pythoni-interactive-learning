/* =========================================================================
   AUDIO ENGINE — ElevenLabs-Only Pipeline ("Alice")
   Voice: Alice (Clear, Engaging Educator) — Voice ID: Xb7hH8MSUJpSbSDYk0k2
   Model: eleven_multilingual_v2
   Zero-Overlap & Immediate Skip-Cancellation Architecture.
   ========================================================================= */
import { audioMap } from './audioMap.js';

export const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
export const MODEL_ID = 'eleven_multilingual_v2';

export const STYLE_SETTINGS = {
  celebration: {
    stability: 0.12,
    similarity_boost: 0.45,
    style: 0.75,
    use_speaker_boost: true
  },
  encouragement: {
    stability: 0.16,
    similarity_boost: 0.50,
    style: 0.65,
    use_speaker_boost: true
  },
  instruction: {
    stability: 0.20,
    similarity_boost: 0.55,
    style: 0.50,
    use_speaker_boost: true
  },
  question: {
    stability: 0.20,
    similarity_boost: 0.55,
    style: 0.55,
    use_speaker_boost: true
  },
  emphasis: {
    stability: 0.16,
    similarity_boost: 0.50,
    style: 0.60,
    use_speaker_boost: true
  },
  thinking: {
    stability: 0.24,
    similarity_boost: 0.60,
    style: 0.35,
    use_speaker_boost: true
  },
  statement: {
    stability: 0.20,
    similarity_boost: 0.55,
    style: 0.50,
    use_speaker_boost: true
  }
};

export let audioMuted = false;
let currentAudioElement = null;
let currentQueue = 0;
let activeAbortController = null;

// In-memory blob URL cache for dynamic ElevenLabs fallback (only if API key exists)
const elevenLabsCache = new Map();
const pendingFetches = new Map();

function teardownCurrentAudio() {
  if (activeAbortController) {
    try { activeAbortController.abort(); } catch {}
    activeAbortController = null;
  }
  if (currentAudioElement) {
    try {
      currentAudioElement.onended = null;
      currentAudioElement.onerror = null;
      currentAudioElement.pause();
      currentAudioElement.currentTime = 0;
      currentAudioElement.removeAttribute('src');
      currentAudioElement.load();
    } catch {}
    currentAudioElement = null;
  }
}

export function stopNarration() {
  currentQueue++;
  teardownCurrentAudio();
}

export function setMuted(muted) {
  audioMuted = Boolean(muted);
  if (audioMuted) {
    stopNarration();
  }
}

export async function getAudioUrl(text, style = 'statement') {
  if (!text || typeof text !== 'string') return null;

  // 1. Check pre-generated static audioMap first (instant, zero latency)
  if (audioMap[text]) {
    return audioMap[text];
  }

  // 2. Check in-memory dynamic cache
  const cacheKey = `${style}::${text}`;
  if (elevenLabsCache.has(cacheKey)) {
    return elevenLabsCache.get(cacheKey);
  }
  if (pendingFetches.has(cacheKey)) {
    return pendingFetches.get(cacheKey);
  }

  // 3. Optional dynamic ElevenLabs API generation (only if VITE_ELEVENLABS_API_KEY is present)
  const apiKey = typeof import.meta !== 'undefined' && import.meta.env
    ? import.meta.env.VITE_ELEVENLABS_API_KEY
    : '';

  if (!apiKey) {
    return null;
  }

  const controller = new AbortController();
  activeAbortController = controller;

  const fetchPromise = (async () => {
    try {
      const voiceSettings = STYLE_SETTINGS[style] || STYLE_SETTINGS.statement;
      const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
        {
          method: 'POST',
          signal: controller.signal,
          headers: {
            'Accept': 'audio/mpeg',
            'Content-Type': 'application/json',
            'xi-api-key': apiKey
          },
          body: JSON.stringify({
            text,
            model_id: MODEL_ID,
            voice_settings: voiceSettings
          })
        }
      );

      if (!response.ok) return null;
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      elevenLabsCache.set(cacheKey, objectUrl);
      return objectUrl;
    } catch {
      return null;
    } finally {
      if (activeAbortController === controller) {
        activeAbortController = null;
      }
      pendingFetches.delete(cacheKey);
    }
  })();

  pendingFetches.set(cacheKey, fetchPromise);
  return fetchPromise;
}

export async function preloadNarration(segments) {
  const segList = Array.isArray(segments) ? segments : [segments];
  await Promise.all(
    segList.map(seg => (seg && seg.text ? getAudioUrl(seg.text, seg.style) : null))
  );
}

async function speakWithToken(seg, token) {
  if (audioMuted || token !== currentQueue || !seg || !seg.text) return;

  const url = await getAudioUrl(seg.text, seg.style || 'statement');
  // Re-check token AFTER async resolution so skipped phases never start playing
  if (!url || audioMuted || token !== currentQueue) return;

  await new Promise((resolve) => {
    if (audioMuted || token !== currentQueue) return resolve();

    teardownCurrentAudio();
    const audio = new Audio(url);
    currentAudioElement = audio;

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (currentAudioElement === audio) {
        currentAudioElement.onended = null;
        currentAudioElement.onerror = null;
        currentAudioElement = null;
      }
      resolve();
    };

    audio.onended = finish;
    audio.onerror = finish;

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          // If skipped while play() was resolving, immediately stop it!
          if (token !== currentQueue || audioMuted) {
            try { audio.pause(); } catch {}
            finish();
          }
        })
        .catch(() => finish());
    }
  });
}

export async function narrate(segments, autoplay = true) {
  // Always stop any previous narration first so nothing ever overlaps
  stopNarration();

  if (!autoplay || audioMuted) return;

  const myQueue = currentQueue;
  const segList = (Array.isArray(segments) ? segments : [segments]).filter(
    s => s && s.text
  );

  for (let i = 0; i < segList.length; i++) {
    if (myQueue !== currentQueue || audioMuted) return;

    // Eagerly preload segment i + 1 while playing segment i
    if (i + 1 < segList.length) {
      const nextSeg = segList[i + 1];
      getAudioUrl(nextSeg.text, nextSeg.style || 'statement');
    }

    await speakWithToken(segList[i], myQueue);
  }
}

export const say = text => ({ text, style: 'statement' });
export const ask = text => ({ text, style: 'question' });
export const cheer = text => ({ text, style: 'celebration' });
export const emphasize = text => ({ text, style: 'emphasis' });
export const think = text => ({ text, style: 'thinking' });
export const celebrate = text => ({ text, style: 'celebration' });
export const instruct = text => ({ text, style: 'encouragement' });
