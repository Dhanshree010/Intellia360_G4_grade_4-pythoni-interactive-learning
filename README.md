# Python Quest · Grade 4: Creating Simple Interactive Programs

An interactive Grade 4 coding module introducing Python programming, `print()`, `input()`, variables, basic data types, math operations, logical thinking, and 4 hands-on mini projects.

---

## Project Structure (Where Every File Lives)

```text
python-interactive-programs/
├── index.html                          # App entry HTML & Google Fonts (Fredoka One, Nunito, Inter)
├── package.json                        # Dependencies & npm scripts (dev, build, preview, generate:audio)
├── tailwind.config.js                  # Tailwind CSS theme & phase color tokens
├── vite.config.js                      # Vite dev server configuration (port 3000)
├── .env.example                        # Template for ElevenLabs API key (copy to .env.local)
│
├── public/
│   ├── favicon.svg                     # App icon
│   └── assets/
│       ├── images/                     # Story slides (slide1.jpg–slide8.jpg) & clickable scenes
│       │   ├── desk_variables.jpg      # Interactive Variable Desk image (click items in Station 1 & Practice)
│       │   └── ide_anatomy.jpg         # Interactive IDE Window image (click zones in Station 1 & Practice)
│       └── audio/                      # Pre-generated ElevenLabs Alice (.mp3) narration files
│
├── scripts/
│   ├── generate_audio.js               # Generates .mp3 narrations via ElevenLabs & updates audioMap.js
│   └── clean_audio.js                  # Removes orphaned .mp3 files not referenced in audioMap.js
│
└── src/
    ├── main.jsx                        # React root mount
    ├── App.jsx                         # Top-level phase router, XP/stars state & zero-overlap audio control
    ├── index.css                       # Cosmic dark glassmorphism theme, typography & animations
    ├── codingData.js                   # 10 Coding Worlds & 100 distinct questions + hints
    │
    ├── components/
    │   ├── TopNav.jsx                  # Fixed capsule navigation bar, BgSymbols, mute toggle & Story track
    │   ├── CodeSnippetCard.jsx         # Python syntax-highlighted code box, variable boxes & image hotspots
    │   └── simulations/
    │       ├── Station1Studio.jsx      # Station 1: Online IDE, Project 1 (Greeting Bot), Variable Desk
    │       ├── Station2MathIntro.jsx   # Station 2: Project 2 (Personal Intro), Project 3 (Calculator), int()
    │       └── Station3LogicGames.jsx  # Station 3: if/elif/else slider, Project 4 (Guessing Game), Bug Buster
    │
    ├── stages/
    │   ├── IntroPhase.jsx              # Welcome & Learning Journey overview
    │   ├── WonderPhase.jsx             # Phase 01: Curiosity hook
    │   ├── StoryPhase.jsx              # Phase 02: 8-slide illustrated Python story
    │   ├── SimulatePhase.jsx           # Phase 03: 3 Stations × 3 Interactive Activities (9 labs)
    │   ├── PracticePhase.jsx           # Phase 04: 10 sequential Game Worlds + quiz + hints
    │   └── ReflectPhase.jsx            # Phase 05: Scoreboard, reflection prompt & celebration screen
    │
    └── utils/
        ├── audio.js                    # ElevenLabs-only playback engine with strict skip/overlap cancellation
        ├── audioMap.js                 # Exact text-to-MP3 asset mapping (auto-updated by generate_audio.js)
        └── narration.js                # 1:1 on-screen narration scripts for Wonder, Story, Simulate & Reflect
```

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```
   Opens at `http://localhost:3000/`.

3. **Build for production:**
   ```bash
   npm run build
   npm run preview
   ```

---

## Audio Narration Setup (ElevenLabs)

1. Copy `.env.example` to `.env.local` (never commit `.env.local`!):
   ```bash
   cp .env.example .env.local
   ```
2. Add your ElevenLabs API key inside `.env.local`:
   ```env
   ELEVENLABS_API_KEY=your_key_here
   ```
3. Generate any missing `.mp3` files and sync `src/utils/audioMap.js`:
   ```bash
   npm run generate:audio
   ```
4. Clean orphaned `.mp3` files if phrases change:
   ```bash
   npm run clean:audio
   ```

---

## Team Git Workflow (Pull & Push)

- **Clone the repository:**
  ```bash
  git clone https://github.com/Dhanshree010/Intellia360_G4_grade_4-pythoni-interactive-learning.git
  cd Intellia360_G4_grade_4-pythoni-interactive-learning
  ```
- **Pull latest updates before making changes:**
  ```bash
  git pull origin main
  ```
- **Stage, commit with a clear descriptive name, and push:**
  ```bash
  git status
  git add <files>
  git commit -m "feat(scope): clear summary of your change"
  git push origin main
  ```
