/**
 * Offline ElevenLabs Audio Pre-Generation Script
 * Voice: Alice (Xb7hH8MSUJpSbSDYk0k2) | Model: eleven_multilingual_v2
 * Generates .mp3 files for:
 *   - Wonder Phase
 *   - Story Phase (8 slides)
 *   - Simulate Phase Guidance (3 stations × 3 activities = 9) + feedback
 *   - Practice Phase (10 worlds × 10 questions = 100 questions + 100 hints) + feedback
 *   - Reflect Phase
 *
 * Usage:
 *   node scripts/generate_audio.js
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { STORY_SLIDES, SIMULATE_ACTIVITIES } from '../src/utils/narration.js';
import { WORLD_QUESTIONS } from '../src/codingData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const AUDIO_DIR = path.join(ROOT_DIR, 'public', 'assets', 'audio');
const AUDIO_MAP_PATH = path.join(ROOT_DIR, 'src', 'utils', 'audioMap.js');
const ENV_LOCAL_PATH = path.join(ROOT_DIR, '.env.local');

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL_ID = 'eleven_multilingual_v2';

const VOICE_SETTINGS = {
  celebration: { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis: { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking: { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true }
};

/**
 * Normalize Python symbols and coding terms for clear, Grade-4-friendly Alice pronunciation.
 */
export function toSpokenText(raw) {
  let s = raw;

  // Edge cases in debugging questions & logic phrases
  s = s.replace(/if\s*\/\s*elif\s*\/\s*else/g, 'if, el-if, and else');
  s = s.replace(/if\s*\/\s*else/g, 'if or else');
  s = s.replace(/print\("Ready"/g, 'print "Ready" without a closing parenthesis');
  s = s.replace(/print\("Hello!\)/g, 'print "Hello!" without a closing quote');
  s = s.replace(/print\(Hello!\)/g, 'print Hello without quotes');
  s = s.replace(/70:`/g, '70 colon');

  // Compound Python expressions first
  s = s.replace(/int\(input\(([^)]*)\)\)/g, (_, inner) =>
    inner.trim() ? `int of input ${inner}` : 'int of input'
  );
  s = s.replace(/print\(([^)]*)\)/g, (_, inner) =>
    inner.trim() ? `print ${inner}` : 'print'
  );
  s = s.replace(/input\(([^)]*)\)/g, (_, inner) =>
    inner.trim() ? `input ${inner}` : 'input'
  );
  s = s.replace(/int\(\)/g, 'int');
  s = s.replace(/str\(\)/g, 'string');
  s = s.replace(/float\(\)/g, 'float');
  s = s.replace(/show\(\)/g, 'show');
  s = s.replace(/#(\s*)/g, 'hashtag ');

  // Error names and keywords
  s = s.replace(/\bSyntaxError\b/g, 'Syntax Error');
  s = s.replace(/\bTypeError\b/g, 'Type Error');
  s = s.replace(/\bIndentationError\b/g, 'Indentation Error');
  s = s.replace(/\bZeroDivisionError\b/g, 'Zero Division Error');
  s = s.replace(/\belif\b/g, 'el-if');
  s = s.replace(/\bIDE\b/g, 'I D E');
  s = s.replace(/\.py\b/g, 'dot P Y');
  s = s.replace(/\(str\)/g, '(string)');
  s = s.replace(/\(int\)/g, '(integer)');
  s = s.replace(/\bstr\b/g, 'string');
  s = s.replace(/\bbool\b/g, 'boolean');

  // Symbolic punctuation & operators
  s = s.replace(/___/g, 'blank');
  s = s.replace(/1[–-]20/g, '1 to 20');
  s = s.replace(/Grade 4\+/g, 'Grade 4 plus');
  s = s.replace(/\(\s*=\s*\)/g, '(equals)');
  s = s.replace(/\(\s*:\s*\)/g, '(colon)');
  s = s.replace(/\(\s*\.\s*\)/g, '(period)');
  s = s.replace(/\(\s*\?\s*\)/g, '(question mark)');
  s = s.replace(/\(\s*\$\s*\)/g, '(dollar sign)');
  s = s.replace(/==/g, ' equals equals ');
  s = s.replace(/!=/g, ' not equal to ');
  s = s.replace(/>=/g, ' greater than or equal to ');
  s = s.replace(/<=/g, ' less than or equal to ');
  s = s.replace(/\s>\s/g, ' is greater than ');
  s = s.replace(/\s<\s/g, ' is less than ');
  s = s.replace(/\s=\s/g, ' equals ');
  s = s.replace(/\s\+\s/g, ' plus ');
  s = s.replace(/\s-\s/g, ' minus ');
  s = s.replace(/\s\*\s/g, ' times ');
  s = s.replace(/\s\/\s/g, ' divided by ');
  s = s.replace(/`/g, '');
  s = s.replace(/🚀/g, '');
  s = s.replace(/\s+([,!.?:])/g, '$1');
  s = s.replace(/\s{2,}/g, ' ').trim();

  return s;
}

function buildPhraseList() {
  const list = [];
  const seen = new Set();

  const add = (text, style, prefix) => {
    if (!text || seen.has(text)) return;
    seen.add(text);
    list.push({ text, style, prefix });
  };

  // 1. Wonder Phase
  add(
    "Every time a game greets you by name or asks for your high score, a computer is following step-by-step instructions written in a coding language like Python!",
    "statement",
    "wonder"
  );
  add(
    "How can we teach a computer to ask questions, remember answers, and play games with us?",
    "question",
    "wonder"
  );

  // 2. Story Phase (8 slides)
  STORY_SLIDES.forEach((slide, idx) => {
    add(slide.body, slide.style || 'statement', `story_${idx + 1}`);
  });

  // 3. Simulate Phase Guidance (3 stations × 3 activities = 9)
  Object.entries(SIMULATE_ACTIVITIES).forEach(([station, activities]) => {
    activities.forEach((act, idx) => {
      add(act.desc, act.style || 'statement', `sim_s${station}_a${idx + 1}`);
    });
  });

  // Simulate Interactive Feedback
  add("Awesome! Your Python code ran cleanly!", "celebration", "sim_fb");
  add("Great job! Greeting Bot talked right back to you!", "celebration", "sim_fb");
  add("You cracked the secret number!", "celebration", "sim_fb");
  add("Bug squashed! Your program runs smoothly now!", "celebration", "sim_fb");

  // 4. Practice Phase — All 10 Worlds × 10 Questions + 100 Hints
  WORLD_QUESTIONS.forEach((questions, wIdx) => {
    questions.forEach((item, qIdx) => {
      add(item.prompt, "question", `w${wIdx + 1}_q${qIdx + 1}`);
      add(item.hint, "encouragement", `w${wIdx + 1}_q${qIdx + 1}_hint`);
    });
  });

  // Practice Quiz Feedback
  add("Correct! Great Python thinking!", "celebration", "quiz_fb");
  add("Not quite! Check the explanation and try the next one.", "encouragement", "quiz_fb");

  // 5. Reflect Phase
  add(
    "What did you learn about creating interactive Python programs? Explain it to PyBot with an example!",
    "thinking",
    "reflect"
  );
  add("Outstanding reflection! Lesson complete!", "celebration", "reflect_done");

  return list;
}

function loadApiKey() {
  if (process.env.ELEVENLABS_API_KEY) return process.env.ELEVENLABS_API_KEY.trim();
  if (process.env.VITE_ELEVENLABS_API_KEY) return process.env.VITE_ELEVENLABS_API_KEY.trim();
  if (fs.existsSync(ENV_LOCAL_PATH)) {
    const envContent = fs.readFileSync(ENV_LOCAL_PATH, 'utf8');
    const match = envContent.match(/^(?:VITE_)?ELEVENLABS_API_KEY=(.+)$/m);
    if (match) return match[1].trim().replace(/^["']|["']$/g, '');
  }
  return '';
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 32);
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function generateWithRetry(apiKey, spokenText, settings, attempt = 1) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: {
      'Accept': 'audio/mpeg',
      'Content-Type': 'application/json',
      'xi-api-key': apiKey
    },
    body: JSON.stringify({
      text: spokenText,
      model_id: MODEL_ID,
      voice_settings: settings
    })
  });

  if (res.status === 429 && attempt <= 3) {
    console.warn(`Rate limited (429), waiting 2500ms before retry ${attempt}...`);
    await sleep(2500);
    return generateWithRetry(apiKey, spokenText, settings, attempt + 1);
  }

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`ElevenLabs API error (${res.status}): ${errText}`);
  }

  return Buffer.from(await res.arrayBuffer());
}

async function main() {
  const syncOnly = process.argv.includes('--sync-map');
  const apiKey = loadApiKey();
  if (!syncOnly && !apiKey) {
    console.error('Missing ELEVENLABS_API_KEY in environment or .env.local');
    process.exit(1);
  }

  fs.mkdirSync(AUDIO_DIR, { recursive: true });
  const phrases = buildPhraseList();
  console.log(`Total narration phrases in module: ${phrases.length}`);

  const generatedMap = {};

  try {
    for (let i = 0; i < phrases.length; i++) {
      const { text, style, prefix } = phrases[i];
      const fileName = `${prefix}_${slugify(text)}_${i}.mp3`;
      const filePath = path.join(AUDIO_DIR, fileName);
      const publicPath = `/assets/audio/${fileName}`;

      if (fs.existsSync(filePath) && fs.statSync(filePath).size > 500) {
        generatedMap[text] = publicPath;
        continue;
      }

      if (syncOnly) {
        continue;
      }

      const spokenText = toSpokenText(text);
      const settings = VOICE_SETTINGS[style] || VOICE_SETTINGS.statement;
      console.log(`[${i + 1}/${phrases.length}] ${fileName} -> "${spokenText.slice(0, 70)}..."`);

      const buffer = await generateWithRetry(apiKey, spokenText, settings);
      fs.writeFileSync(filePath, buffer);
      generatedMap[text] = publicPath;

      await sleep(250);
    }
  } finally {
    const mapContent = `// Auto-generated by scripts/generate_audio.js\nexport const audioMap = ${JSON.stringify(generatedMap, null, 2)};\nexport default audioMap;\n`;
    fs.writeFileSync(AUDIO_MAP_PATH, mapContent, 'utf8');
    console.log(`Updated ${AUDIO_MAP_PATH} with ${Object.keys(generatedMap).length} / ${phrases.length} entries.`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch(err => {
    console.error(err);
    process.exit(1);
  });
}
