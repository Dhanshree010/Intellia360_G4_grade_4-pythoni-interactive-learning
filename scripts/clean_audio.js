/**
 * Audio Cleanup Script — removes orphaned .mp3 files not referenced in audioMap.js
 * Usage: node scripts/clean_audio.js
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { audioMap } from '../src/utils/audioMap.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AUDIO_DIR = path.resolve(__dirname, '..', 'public', 'assets', 'audio');

if (!fs.existsSync(AUDIO_DIR)) {
  console.log('No audio directory found; nothing to clean.');
  process.exit(0);
}

const activeFiles = new Set(
  Object.values(audioMap).map(relPath => path.basename(relPath))
);

const existingFiles = fs.readdirSync(AUDIO_DIR).filter(f => f.endsWith('.mp3'));
let removed = 0;

for (const file of existingFiles) {
  if (!activeFiles.has(file)) {
    fs.unlinkSync(path.join(AUDIO_DIR, file));
    console.log(`[removed] ${file}`);
    removed++;
  }
}

console.log(`Cleanup complete. Removed ${removed} orphaned audio file(s).`);
