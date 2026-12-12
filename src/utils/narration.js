import { say, ask, cheer, emphasize, think, instruct } from './audio.js';

// Strict 1:1 parity with on-screen paragraphs, simulation guidance, questions, and hints (never titles).

export const STORY_SLIDES = [
  {
    id: 1,
    title: "What Is Coding & Programming?",
    image: "/assets/images/slide1.jpg",
    body: "Coding is writing clear, step-by-step instructions that a computer can follow. Just like a recipe tells a chef how to bake cookies, a program tells a computer what to do in exact order!",
    quote: "Code = Step-by-step instructions for a computer.",
    bubble: "Computers are fast, but they need your clear steps to know what to do!",
    style: "statement"
  },
  {
    id: 2,
    title: "Meet Python Everywhere!",
    image: "/assets/images/slide2.jpg",
    body: "Python is a friendly, popular coding language named after a comedy show, not a snake! People use Python to build fun games, helpful websites, smart robots, and even space science tools.",
    quote: "Python is easy to read and powers games, apps, and robots!",
    bubble: "Even NASA and game makers love using Python because it reads like English!",
    style: "celebration"
  },
  {
    id: 3,
    title: "Your Python Playground (IDE)",
    image: "/assets/images/slide3.jpg",
    body: "To run Python, you can install Python on a computer or open an online IDE right in your web browser. An IDE gives you a code editor where you type instructions and an output screen to see results!",
    quote: "Editor (Write Code) + Run Button = Live Output!",
    bubble: "An online IDE lets you test Python code immediately with zero setup!",
    style: "statement"
  },
  {
    id: 4,
    title: "Talking with print() and input()",
    image: "/assets/images/slide4.jpg",
    body: "The print() command shows a message on the screen, like print(\"Hello!\"). The input() command pauses the program and waits for the user to type an answer on the keyboard!",
    quote: "print() speaks to the user · input() listens to the user.",
    bubble: "Together, print() and input() turn a silent screen into a conversation!",
    style: "emphasis"
  },
  {
    id: 5,
    title: "Variables & Basic Data Types",
    image: "/assets/images/slide5.jpg",
    body: "A variable is like a labeled box that stores information in memory, such as name = \"Maya\" or score = 10. Text inside quotes is a string (str), whole numbers are integers (int), and decimals are floats!",
    quote: "Strings (\"Hi\") hold text · Integers (42) hold whole numbers.",
    bubble: "Give every variable a clear box name so your program never forgets!",
    style: "emphasis"
  },
  {
    id: 6,
    title: "Python Math Superpowers",
    image: "/assets/images/slide6.jpg",
    body: "Python works like a super-fast calculator! Use + to add, - to subtract, * to multiply, and / to divide. Remember to wrap input() with int() before doing math on numbers a user types!",
    quote: "int(input(\"Age: \")) turns typed text into a real number for math!",
    bubble: "Watch out: \"5\" + \"3\" joins text into \"53\", while 5 + 3 equals 8!",
    style: "encouragement"
  },
  {
    id: 7,
    title: "Logical Thinking & Decisions",
    image: "/assets/images/slide7.jpg",
    body: "Logical thinking helps programs make smart choices! Using if, elif, and else, Python checks if a condition is True or False—like checking if your guess matches the secret number!",
    quote: "if guess == secret: celebrate!   else: try again!",
    bubble: "Conditions are like road signs that steer your program down the right path!",
    style: "emphasis"
  },
  {
    id: 8,
    title: "Building Interactive Programs!",
    image: "/assets/images/slide8.jpg",
    body: "Awesome job! Now you know print(), input(), variables, math, and logic. Step into the Simulation Lab to code and test a Greeting Bot, Personal Intro, Calculator, and Number Guessing Game!",
    quote: "Ready to write and run real interactive Python projects?",
    bubble: "Click below to enter the Python Coding Lab!",
    style: "celebration"
  }
];

export const SIMULATE_ACTIVITIES = {
  1: [
    {
      title: 'Activity 1: Online IDE & print()',
      desc: 'Type a greeting inside print("...") and click Run Code to see your browser IDE output!',
      icon: '💻',
      style: 'encouragement'
    },
    {
      title: 'Activity 2: Project 1 — Greeting Bot',
      desc: 'Run a real interactive chat program using input() to ask for your name and mood!',
      icon: '🤖',
      style: 'statement'
    },
    {
      title: 'Activity 3: Variable Box & Data Types',
      desc: 'Inspect labeled memory boxes and see how quotes turn numbers into text (str vs int)!',
      icon: '📦',
      style: 'emphasis'
    }
  ],
  2: [
    {
      title: 'Activity 1: Project 2 — Personal Intro',
      desc: 'Build a Personal Introduction Program that stores your name, age, and hobby, then calculates age + 1!',
      icon: '👋',
      style: 'encouragement'
    },
    {
      title: 'Activity 2: Project 3 — Simple Calculator',
      desc: 'Choose two numbers and a math operator (+, -, *, /) to test Python arithmetic!',
      icon: '🧮',
      style: 'statement'
    },
    {
      title: 'Activity 3: Text Joining vs Number Math',
      desc: 'Toggle int(input()) on and off to see why "5" + "3" gives "53" while 5 + 3 equals 8!',
      icon: '🔄',
      style: 'emphasis'
    }
  ],
  3: [
    {
      title: 'Activity 1: if / elif / else Decisions',
      desc: 'Slide the score to watch Python test each condition and pick the matching True branch!',
      icon: '🧠',
      style: 'statement'
    },
    {
      title: 'Activity 2: Project 4 — Guessing Game',
      desc: 'Play the Number Guessing Game powered by Python if / elif / else logic!',
      icon: '🎯',
      style: 'encouragement'
    },
    {
      title: 'Activity 3: Bug Buster Challenge',
      desc: 'Spot the broken Python line and pick the right fix to make the program run cleanly!',
      icon: '🛠️',
      style: 'question'
    }
  ]
};

export function wonderNarration() {
  return [
    say("Every time a game greets you by name or asks for your high score, a computer is following step-by-step instructions written in a coding language like Python!"),
    ask("How can we teach a computer to ask questions, remember answers, and play games with us?")
  ];
}

export function getStoryNarration(slideIndex) {
  const slide = STORY_SLIDES[slideIndex];
  if (!slide) return [];
  const fn =
    slide.style === 'celebration'
      ? cheer
      : slide.style === 'emphasis'
      ? emphasize
      : slide.style === 'encouragement'
      ? instruct
      : say;
  return [fn(slide.body)];
}

export function simulateActivityNarration(station, actIdx) {
  const act = SIMULATE_ACTIVITIES[station]?.[actIdx];
  if (!act) return [];
  const fn =
    act.style === 'encouragement'
      ? instruct
      : act.style === 'emphasis'
      ? emphasize
      : act.style === 'question'
      ? ask
      : say;
  return [fn(act.desc)];
}

export function reflectNarration() {
  return [
    think("What did you learn about creating interactive Python programs? Explain it to PyBot with an example!")
  ];
}
