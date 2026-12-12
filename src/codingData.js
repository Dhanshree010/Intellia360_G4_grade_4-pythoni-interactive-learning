/* =========================================================================
   CODING DATA — 100 DISTINCT GRADE 4 PYTHON QUESTIONS & HINTS
   10 Worlds × 10 Unique Questions Each (Deterministic prompts & hints for MP3 audio)
   ========================================================================= */

export const PRACTICE_WORLDS = [
  { id: 0, name: "Code Camp", icon: "🏕️", range: "Q1–10", difficulty: 1, rule: "CODING BASICS" },
  { id: 1, name: "IDE Island", icon: "💻", range: "Q11–20", difficulty: 1, rule: "PYTHON & IDE" },
  { id: 2, name: "Print Peak", icon: "🖨️", range: "Q21–30", difficulty: 1, rule: "PRINT() COMMAND" },
  { id: 3, name: "Input Valley", icon: "⌨️", range: "Q31–40", difficulty: 2, rule: "INPUT() & GREETING BOT" },
  { id: 4, name: "Variable Vault", icon: "📦", range: "Q41–50", difficulty: 2, rule: "VARIABLES & TYPES" },
  { id: 5, name: "Math Mountain", icon: "🧮", range: "Q51–60", difficulty: 2, rule: "PYTHON MATH & CALCULATOR" },
  { id: 6, name: "Intro Plaza", icon: "👋", range: "Q61–70", difficulty: 3, rule: "PERSONAL INTRO PROGRAM" },
  { id: 7, name: "Logic Labyrinth", icon: "🧠", range: "Q71–80", difficulty: 3, rule: "LOGICAL THINKING" },
  { id: 8, name: "Guessing Arena", icon: "🎯", range: "Q81–90", difficulty: 4, rule: "NUMBER GUESSING GAME" },
  { id: 9, name: "Bug-Buster Citadel", icon: "🛠️", range: "Q91–100", difficulty: 4, rule: "DEBUG & BUILD" }
];

const q = (prompt, correct, distractors, hint, explanation, diagramData) => ({
  prompt,
  correct,
  distractors,
  hint,
  explanation,
  diagramData
});

export const WORLD_QUESTIONS = [
  // ================= WORLD 0: CODE CAMP (Q1–10) =================
  [
    q(
      "What is coding in simple words?",
      "Writing step-by-step instructions for a computer",
      ["Playing video games without any rules", "Drawing pictures on paper", "Turning a screen off and on"],
      "Think about how we tell a robot or computer every single step to follow.",
      "Coding means writing clear, step-by-step instructions so a computer knows what to do.",
      { mode: "code", badge: "Coding Basics", lines: ["print(\"Hello, World!\")", "name = input(\"Your name? \")"] }
    ),
    q(
      "A list of step-by-step instructions for solving a task is called an ___.",
      "algorithm",
      ["keyboard", "battery", "wallpaper"],
      "It starts with 'algo' and means an ordered plan of steps.",
      "An algorithm is a step-by-step plan or set of instructions to finish a task.",
      { mode: "code", badge: "Algorithm", lines: ["# 1. Wake up", "# 2. Brush teeth", "# 3. Eat breakfast"] }
    ),
    q(
      "Why must coding instructions be written in the right order?",
      "Computers follow steps one by one from top to bottom",
      ["Computers guess what you meant", "Order does not matter in coding", "Computers read code backwards"],
      "Look at lines 1, 2, and 3. Which line runs first?",
      "Python runs line 1 first, then line 2, then line 3 in exact top-to-bottom order.",
      { mode: "code", badge: "Sequence", lines: ["score = 5", "score = score + 2", "print(score)"], ioOutput: "7" }
    ),
    q(
      "Which everyday activity is most like a computer program?",
      "Following a cookie recipe step by step",
      ["Staring at a blank page", "Throwing dice randomly", "Closing a wooden box"],
      "Which one has numbered steps you follow from start to finish?",
      "Just like a recipe tells a baker each step in order, a program tells a computer each step.",
      { mode: "code", badge: "Recipe = Program", lines: ["print(\"Step 1: Mix flour\")", "print(\"Step 2: Bake cookies\")"] }
    ),
    q(
      "What happens if you try to print a variable before creating it?",
      "Error! Python cannot print name before it exists",
      ["It prints Maya anyway", "Python swaps the lines for you", "It prints a smiley face"],
      "Remember computers read top to bottom. On line 1, does Python know what name is yet?",
      "You must store a value in a variable before trying to print it!",
      { mode: "code", badge: "Order Matters", lines: ["print(name)   # Line 1", "name = \"Maya\" # Line 2"] }
    ),
    q(
      "Maya runs these three lines of code. What number appears on the screen?",
      "7",
      ["5", "2", "52"],
      "Start with 5 points, then add 2 more on the next line.",
      "Line 1 sets points to 5. Line 2 adds 2 to make 7. Line 3 prints 7.",
      { mode: "code", badge: "Trace Code", lines: ["points = 5", "points = points + 2", "print(points)"] }
    ),
    q(
      "What does an interactive program do that a plain poster cannot do?",
      "It responds to what the user types or clicks",
      ["It stays frozen forever", "It only uses paper and glue", "It never changes on screen"],
      "Think about the word 'interact'—talking back and forth with the user!",
      "An interactive program takes input from a person and responds right back.",
      { mode: "code", badge: "Interactive", lines: ["user = input(\"Name? \")", "print(\"Welcome\", user)"] }
    ),
    q(
      "In a computer program, what is 'input'?",
      "Information sent into the program by the user",
      ["Power coming from the wall plug", "The sound coming out of speakers", "A broken wire inside a laptop"],
      "When you type on a keyboard, you are putting information IN to the computer.",
      "Input is data a user sends into the program, like typing their name or clicking a button.",
      { mode: "code", badge: "Input", lines: ["pet = input(\"Favorite pet? \")"] }
    ),
    q(
      "In a computer program, what is 'output'?",
      "What the program shows back to the user on screen",
      ["Keys you press on the keyboard", "Dust on the monitor", "Turning off the Wi-Fi"],
      "Think about what comes OUT of the program onto the screen!",
      "Output is the message, number, or result a program displays on screen.",
      { mode: "code", badge: "Output", lines: ["print(\"Great job!\")"], ioOutput: "Great job!" }
    ),
    q(
      "Leo wants PyBot to walk forward 3 steps, then turn right. Which step comes first?",
      "Walk forward 3 steps",
      ["Turn right", "Jump 10 times", "Shut down"],
      "Check the order in the sentence: what does Leo want PyBot to do BEFORE turning?",
      "Programs follow steps in order, so 'walk forward 3 steps' must go on line 1.",
      { mode: "code", badge: "First Step", lines: ["# Line 1: walk_forward(3)", "# Line 2: turn_right()"] }
    )
  ],

  // ================= WORLD 1: IDE ISLAND (Q11–20) =================
  [
    q(
      "What is Python?",
      "A beginner-friendly programming language",
      ["A type of computer mouse", "A video player app", "A plastic keyboard cover"],
      "You are learning it right now to write interactive programs!",
      "Python is a popular, easy-to-read programming language used for games, apps, robots, and AI.",
      { mode: "code", badge: "Meet Python", lines: ["# Python reads like English!", "print(\"I love Python!\")"] }
    ),
    q(
      "Why was the Python language named 'Python'?",
      "After a funny TV comedy show",
      ["Because only snakes can read it", "After a mountain in Antarctica", "Because it runs only in zoos"],
      "Surprise! It was NOT named after the animal.",
      "Python's creator loved a comedy show called Monty Python's Flying Circus!",
      { mode: "code", badge: "Fun Fact", lines: ["print(\"Named after a comedy show!\")"] }
    ),
    q(
      "What is an online IDE used for?",
      "Writing and running Python code in a web browser",
      ["Cleaning dust off a monitor", "Charging a phone battery", "Printing paper stickers"],
      "An IDE gives you a code editor and a Run button right on a website.",
      "An online IDE lets you write, run, and test Python code straight in your browser.",
      { mode: "code", badge: "Online IDE", lines: ["print(\"Running in my browser!\")"], ioOutput: "Running in my browser!" }
    ),
    q(
      "Which of these can people build using Python?",
      "Games, websites, robots, and space science tools",
      ["Wooden chairs and tables", "Paper airplanes", "Cotton T-shirts"],
      "Think about digital things that run on computers and smart machines.",
      "Python powers video games, websites, smart robots, and space exploration tools.",
      { mode: "code", badge: "Python Uses", lines: ["# Games, Websites, Robots & Space!", "print(\"Launching Rocket!\")"] }
    ),
    q(
      "In an IDE, where do you type your Python instructions?",
      "In the Code Editor panel",
      ["Inside the power plug", "On the back of the laptop", "Inside the speaker grill"],
      "One side edits code, and the other side shows output. Which one do you type in?",
      "You write your Python lines inside the Code Editor panel.",
      {
        mode: "image_select",
        badge: "Click the Code Editor zone on the IDE image!",
        imageSrc: "/assets/images/ide_anatomy.jpg",
        hotspots: [
          { id: "file", label: "game.py", left: "11%", top: "26%", width: "38%", height: "20%" },
          { id: "run", label: "RUN", left: "51%", top: "26%", width: "38%", height: "20%" },
          { id: "editor", label: "Code Editor", left: "11%", top: "47%", width: "38%", height: "28%", optionMatch: "In the Code Editor panel" },
          { id: "output", label: "Output Console", left: "51%", top: "47%", width: "38%", height: "28%", optionMatch: "Inside the speaker grill" }
        ]
      }
    ),
    q(
      "In an IDE, where do you see the result of print(\"Hi!\")?",
      "In the Output or Console panel",
      ["Under the spacebar key", "Inside the battery icon", "In the browser bookmark bar"],
      "When you press Run, the answer appears in the Output screen.",
      "The IDE displays your program's printed results in the Output/Console window.",
      {
        mode: "image_select",
        badge: "Click the Output Console on the IDE image!",
        imageSrc: "/assets/images/ide_anatomy.jpg",
        hotspots: [
          { id: "file", label: "game.py", left: "11%", top: "26%", width: "38%", height: "20%" },
          { id: "run", label: "RUN", left: "51%", top: "26%", width: "38%", height: "20%" },
          { id: "editor", label: "Code Editor", left: "11%", top: "47%", width: "38%", height: "28%" },
          { id: "output", label: "Output Console", left: "51%", top: "47%", width: "38%", height: "28%", optionMatch: "In the Output or Console panel" }
        ]
      }
    ),
    q(
      "Which file ending do Python program files normally use?",
      ".py",
      [".mp3", ".png", ".pdf"],
      "Look at the first two letters of the word Python!",
      "Python files end with .py, such as greeting_bot.py.",
      {
        mode: "image_select",
        badge: "Click the Python file tab on the IDE image!",
        imageSrc: "/assets/images/ide_anatomy.jpg",
        hotspots: [
          { id: "file", label: "game.py (.py)", left: "11%", top: "26%", width: "38%", height: "20%", optionMatch: ".py" },
          { id: "run", label: "RUN", left: "51%", top: "26%", width: "38%", height: "20%" },
          { id: "editor", label: "Code Editor", left: "11%", top: "47%", width: "38%", height: "28%" },
          { id: "output", label: "Output Console", left: "51%", top: "47%", width: "38%", height: "28%" }
        ]
      }
    ),
    q(
      "What does clicking the Run button in a Python IDE do?",
      "It tells Python to execute your code",
      ["It deletes all your work", "It turns off the internet", "It changes the screen brightness"],
      "When your code is ready, you press Run to test it!",
      "Clicking Run executes your Python lines from top to bottom and shows the output.",
      { mode: "code", badge: "Run Code", lines: ["print(\"Go Python!\")"], ioOutput: "Go Python!" }
    ),
    q(
      "Emma types print(\"Level Up!\") in her online IDE and clicks Run. What appears?",
      "Level Up!",
      ["print(\"Level Up!\")", "Nothing appears", "Error"],
      "Only the text inside the quotes gets printed on the output screen.",
      "Clicking Run runs print(\"Level Up!\"), displaying Level Up! in the Output panel.",
      { mode: "code", badge: "IDE Test", lines: ["print(\"Level Up!\")"] }
    ),
    q(
      "What is a Python comment starting with # used for?",
      "Leaving helpful notes for humans that Python skips",
      ["Making the computer run twice as fast", "Deleting a variable forever", "Adding two numbers together"],
      "Python ignores lines that start with a hashtag #.",
      "Comments starting with # help coders explain what their code does without affecting execution.",
      { mode: "code", badge: "Comments", lines: ["# This is a note for coders", "print(\"Hi!\")"] }
    )
  ],

  // ================= WORLD 2: PRINT PEAK (Q21–30) =================
  [
    q(
      "Which Python command displays a message on the screen?",
      "print(\"Hello!\")",
      ["show(\"Hello!\")", "display(\"Hello!\")", "say(\"Hello!\")"],
      "It sounds like printing words onto a page, all in lowercase letters.",
      "In Python, print(\"Hello!\") displays text inside the output screen.",
      { mode: "code", badge: "print()", lines: ["# Display Hello! on screen"] }
    ),
    q(
      "What happens when you run print(\"Python Rocks!\")?",
      "It prints Python Rocks! without quotes",
      ["It prints \"Python Rocks!\" with quotes", "It prints the word print", "It causes an error"],
      "Quotes tell Python it's text, but Python hides the quotes when printing.",
      "Python prints the words inside the quotes: Python Rocks!",
      { mode: "code", badge: "Text Output", lines: ["print(\"Python Rocks!\")"] }
    ),
    q(
      "Why do we put quotation marks around text inside print(\"Hi\")?",
      "So Python knows Hi is text, not a command or variable",
      ["To make the letters look bigger", "To change the font color to red", "Because Python cannot read words"],
      "Without quotes, Python thinks a word is a variable name!",
      "Matching quotes tell Python that the characters inside are a text string.",
      { mode: "code", badge: "Quotes Matter", lines: ["print(\"Hi\")   # Text string"] }
    ),
    q(
      "What happens when Python runs both of these print() lines?",
      "It prints Welcome on line 1 and Maya on line 2",
      ["It prints WelcomeMaya on one line", "It prints only Maya", "It prints only Welcome"],
      "Each print() command automatically finishes with a new line.",
      "Each print() displays on its own line: Welcome first, then Maya below it.",
      { mode: "code", badge: "Two Lines", lines: ["print(\"Welcome\")", "print(\"Maya\")"] }
    ),
    q(
      "Can print() display numbers without quotes, like print(42)?",
      "Yes, it prints 42",
      ["No, numbers always crash print()", "It prints forty-two in words", "It prints 0 instead"],
      "Numbers don't need quotes! Try tracing print(42).",
      "Python can print numbers directly: print(42) outputs 42.",
      { mode: "code", badge: "Print Numbers", lines: ["print(42)"] }
    ),
    q(
      "Which command prints a blank empty line for spacing?",
      "print()",
      ["empty()", "space()", "blank()"],
      "Calling print with nothing inside the parentheses prints an empty line!",
      "print() with empty parentheses creates a blank line in the output.",
      { mode: "code", badge: "Blank Line", lines: ["print(\"Top\")", "print()", "print(\"Bottom\")"] }
    ),
    q(
      "What does print(\"Score:\", 100) display on screen?",
      "Score: 100",
      ["Score:100withnospace", "100 Score:", "Error"],
      "A comma inside print() puts a neat space between items!",
      "Using a comma in print(\"Score:\", 100) prints Score: 100 with a space between them.",
      { mode: "code", badge: "Comma Space", lines: ["print(\"Score:\", 100)"] }
    ),
    q(
      "Look closely at print('Go Team!'). Are single quotes allowed in Python?",
      "Yes, single quotes work just like double quotes",
      ["No, only double quotes work", "Single quotes erase the text", "It prints Go Team! backwards"],
      "In Python, you can use matching '...' or \"...\" around a string.",
      "Both single quotes ('...') and double quotes (\"...\") work for strings as long as they match.",
      { mode: "code", badge: "Single Quotes", lines: ["print('Go Team!')"] }
    ),
    q(
      "Noah wants to print a rocket emoji and the word Launch! Which line works?",
      "print(\"🚀 Launch!\")",
      ["print(🚀 Launch!)", "output(\"🚀 Launch!\")", "write(\"🚀 Launch!\")"],
      "Remember the exact command name and matching quotes around text!",
      "print(\"🚀 Launch!\") uses the right command and matching quotes.",
      { mode: "code", badge: "Emoji Print", lines: ["# Print 🚀 Launch!"] }
    ),
    q(
      "What does this 2-line program print on screen?",
      "5 + 3 on line 1, and 8 on line 2",
      ["8 on both lines", "5 + 3 on both lines", "53 on line 2"],
      "Line 1 has quotes around 5 + 3, while line 2 has NO quotes!",
      "\"5 + 3\" in quotes prints as text, while 5 + 3 without quotes calculates 8.",
      { mode: "code", badge: "Quotes vs Math", lines: ["print(\"5 + 3\")", "print(5 + 3)"] }
    )
  ],

  // ================= WORLD 3: INPUT VALLEY (Q31–40) =================
  [
    q(
      "What does the input() command do in Python?",
      "It pauses and waits for the user to type an answer",
      ["It shuts down the computer", "It only prints numbers", "It changes the background color"],
      "Think about what happens when Greeting Bot asks for your name!",
      "input() shows a prompt, pauses the program, and waits for the user to type and press Enter.",
      { mode: "code", badge: "input()", lines: ["name = input(\"What is your name? \")"] }
    ),
    q(
      "In Greeting Bot, the user types Maya. What does the bot print?",
      "Hi Maya!",
      ["Hi name!", "What is your name?", "Maya"],
      "The variable name holds \"Maya\", so Python swaps name with Maya.",
      "input() stores \"Maya\" inside name, so \"Hi \" + name + \"!\" prints \"Hi Maya!\".",
      { mode: "code", badge: "Greeting Bot", lines: ["name = input(\"What is your name? \")", "print(\"Hi \" + name + \"!\")"], ioInput: "Maya" }
    ),
    q(
      "Why do we write name = input(\"Your name? \") instead of just input(\"Your name? \")?",
      "To save what the user typed inside a variable box",
      ["Because = prints the name twice", "Because Python crashes without the word name", "To erase the user's answer"],
      "If you don't save it in a variable, the program forgets the answer right away!",
      "Assigning input() to a variable lets you remember and reuse the user's answer later.",
      { mode: "code", badge: "Save Input", lines: ["name = input(\"Your name? \")", "print(name)"] }
    ),
    q(
      "The user types panda when asked for a favorite animal. What prints?",
      "I love panda too!",
      ["I love animal too!", "Favorite animal?", "Error"],
      "Look at what gets stored inside the variable animal.",
      "The variable animal stores \"panda\", so Python prints \"I love panda too!\".",
      { mode: "code", badge: "User Choice", lines: ["animal = input(\"Favorite animal? \")", "print(\"I love \" + animal + \" too!\")"], ioInput: "panda" }
    ),
    q(
      "In Greeting Bot, Leo types happy for mood. What is the full output?",
      "Glad you feel happy, Leo!",
      ["Glad you feel mood, name!", "Leo happy", "Glad you feel Leo, happy!"],
      "Match each variable carefully: name is Leo and mood is happy.",
      "name holds \"Leo\" and mood holds \"happy\", so it prints \"Glad you feel happy, Leo!\".",
      { mode: "code", badge: "Two Inputs", lines: ["name = input(\"Name? \")", "mood = input(\"Mood? \")", "print(\"Glad you feel \" + mood + \", \" + name + \"!\")"], ioInput: "Leo, happy" }
    ),
    q(
      "What data type does input() ALWAYS return before you convert it?",
      "str (string / text)",
      ["int (integer)", "float (decimal)", "bool (True/False)"],
      "Even if someone types 9, input() treats keyboard typing as text first!",
      "input() always gives back a string (str) until you convert it with int() or float().",
      { mode: "code", badge: "Input Type", lines: ["answer = input(\"Type a number: \")"] }
    ),
    q(
      "What is the text inside the parentheses of input(\"City? \") called?",
      "A prompt message for the user",
      ["A math formula", "A secret password", "An error message"],
      "It prompts (asks) the user so they know what to type!",
      "The text inside input(\"City? \") is the prompt shown to guide the user.",
      { mode: "code", badge: "Prompt", lines: ["city = input(\"City? \")"] }
    ),
    q(
      "Which line lets Greeting Bot ask the user for their favorite color?",
      "color = input(\"Favorite color? \")",
      ["color = print(\"Favorite color? \")", "input = color(\"Favorite color? \")", "print(\"color\")"],
      "Put the variable name on the left, = in the middle, and input() on the right.",
      "color = input(\"Favorite color? \") asks the question and saves the answer in color.",
      { mode: "code", badge: "Ask Color", lines: ["# Ask and save favorite color"] }
    ),
    q(
      "Why do we put a space at the end of \"What is your name? \" inside input()?",
      "So the user's typing doesn't squish right against the question mark",
      ["Because Python crashes without a space", "To double the font size", "To make the text invisible"],
      "Compare \"Name?Maya\" versus \"Name? Maya\" on screen!",
      "Adding a trailing space makes the terminal prompt neat and easy to read when typing.",
      { mode: "code", badge: "Clean Prompt", lines: ["name = input(\"What is your name? \")"] }
    ),
    q(
      "Ava types blue for color. What does this Greeting Bot output?",
      "Nice! Blue is awesome, Ava!",
      ["Nice! color is awesome, name!", "Ava blue", "Error"],
      "Look at the variable values: color holds \"blue\" and name holds \"Ava\".",
      "Python prints \"Nice!\", then color (\"blue\"), then \"is awesome, Ava!\".",
      { mode: "code", badge: "Greeting Reply", lines: ["name = \"Ava\"", "color = input(\"Color? \")", "print(\"Nice!\", color, \"is awesome,\", name + \"!\")"], ioInput: "Blue" }
    )
  ],

  // ================= WORLD 4: VARIABLE VAULT (Q41–50) =================
  [
    q(
      "What is a variable in Python?",
      "A labeled storage box in memory that holds a value",
      ["A button on the mouse", "A type of printer paper", "A broken line of code"],
      "Think of a box with a sticky-note label on the front!",
      "A variable is like a labeled box that stores data such as text or numbers in memory.",
      { mode: "boxes", boxes: [{ name: "player", value: "\"Maya\"" }, { name: "level", value: "4" }] }
    ),
    q(
      "Look at the variable box for player_name. What data type is \"Sophia\"?",
      "str (string)",
      ["int (integer)", "float (decimal)", "bool (True/False)"],
      "Look at the quotation marks around \"Sophia\".",
      "Any text inside quotation marks like \"Sophia\" is a string (str).",
      { mode: "boxes", boxes: [{ name: "player_name", value: "\"Sophia\"" }] }
    ),
    q(
      "What data type is the whole number 10 stored inside age?",
      "int (integer)",
      ["str (string)", "float (decimal)", "bool (True/False)"],
      "It has no quotes and no decimal point.",
      "Whole numbers without quotes or decimals are integers (int).",
      {
        mode: "image_select",
        badge: "Find 10 on PyBot's Desk or pick below!",
        imageSrc: "/assets/images/desk_variables.jpg",
        hotspots: [
          { id: "maya", label: "Maya", left: "6%", top: "18%", width: "42%", height: "34%", optionMatch: "str (string)" },
          { id: "ten", label: "10", left: "52%", top: "18%", width: "42%", height: "34%", optionMatch: "int (integer)" },
          { id: "timer", label: "9.5", left: "6%", top: "55%", width: "42%", height: "36%", optionMatch: "float (decimal)" },
          { id: "flag", label: "True", left: "52%", top: "55%", width: "42%", height: "36%", optionMatch: "bool (True/False)" }
        ]
      }
    ),
    q(
      "What data type is 9.5 stored inside star_rating?",
      "float (decimal)",
      ["int (integer)", "str (string)", "bool (True/False)"],
      "Notice the decimal point between 9 and 5!",
      "Numbers with a decimal point like 9.5 are floating-point numbers (float).",
      {
        mode: "image_select",
        badge: "Find 9.5 on PyBot's Desk or pick below!",
        imageSrc: "/assets/images/desk_variables.jpg",
        hotspots: [
          { id: "maya", label: "Maya", left: "6%", top: "18%", width: "42%", height: "34%", optionMatch: "str (string)" },
          { id: "ten", label: "10", left: "52%", top: "18%", width: "42%", height: "34%", optionMatch: "int (integer)" },
          { id: "timer", label: "9.5", left: "6%", top: "55%", width: "42%", height: "36%", optionMatch: "float (decimal)" },
          { id: "flag", label: "True", left: "52%", top: "55%", width: "42%", height: "36%", optionMatch: "bool (True/False)" }
        ]
      }
    ),
    q(
      "What data type is True stored inside game_over?",
      "bool (boolean)",
      ["str (string)", "int (integer)", "float (decimal)"],
      "True and False are the two values of a special logic type.",
      "True and False (without quotes) are boolean (bool) values.",
      {
        mode: "image_select",
        badge: "Find True on PyBot's Desk or pick below!",
        imageSrc: "/assets/images/desk_variables.jpg",
        hotspots: [
          { id: "maya", label: "Maya", left: "6%", top: "18%", width: "42%", height: "34%", optionMatch: "str (string)" },
          { id: "ten", label: "10", left: "52%", top: "18%", width: "42%", height: "34%", optionMatch: "int (integer)" },
          { id: "timer", label: "9.5", left: "6%", top: "55%", width: "42%", height: "36%", optionMatch: "float (decimal)" },
          { id: "flag", label: "True", left: "52%", top: "55%", width: "42%", height: "36%", optionMatch: "bool (boolean)" }
        ]
      }
    ),
    q(
      "Watch out! Why is \"25\" inside quotes a string instead of an integer?",
      "Because anything inside quotes is treated as text",
      ["Because 25 is too big to be an integer", "Because Python has no integers over 10", "Because double quotes mean multiply"],
      "Quotes always turn whatever is inside them into text!",
      "Even digits inside quotes like \"25\" are strings (str), not numbers.",
      { mode: "boxes", boxes: [{ name: "door_code", value: "\"25\"" }] }
    ),
    q(
      "Which variable name follows Python's naming rules?",
      "high_score",
      ["high score", "1st_place", "my-name"],
      "Variable names cannot have spaces, dashes, or start with a digit. Underscores _ are great!",
      "high_score uses letters and an underscore _, which is valid in Python.",
      { mode: "code", badge: "Variable Names", lines: ["# Pick the valid variable name!"] }
    ),
    q(
      "What does score print at the end of these two lines?",
      "20",
      ["10", "30", "0"],
      "A variable box can change! The new value replaces the old value.",
      "Line 1 puts 10 in score, then line 2 updates score to 20, so print(score) outputs 20.",
      { mode: "code", badge: "Update Variable", lines: ["score = 10", "score = 20", "print(score)"] }
    ),
    q(
      "In Python, what does the single equals sign (=) in lives = 3 do?",
      "It stores 3 inside the variable named lives",
      ["It asks if lives equals 3", "It deletes the number 3", "It prints 3 three times"],
      "One equals sign assigns (stores) a value into a variable box.",
      "Single = assigns a value to a variable; double == is used to compare two values.",
      { mode: "code", badge: "Assignment", lines: ["lives = 3"] }
    ),
    q(
      "Which variable holds a float (decimal number)?",
      "height = 4.2",
      ["name = \"Oliver\"", "coins = 15", "won = False"],
      "Look for the variable storing a number with a decimal point.",
      "4.2 has a decimal point and no quotes, making height a float.",
      { mode: "boxes", boxes: [{ name: "name", value: "\"Oliver\"" }, { name: "coins", value: "15" }, { name: "height", value: "4.2" }, { name: "won", value: "False" }] }
    )
  ],

  // ================= WORLD 5: MATH MOUNTAIN (Q51–60) =================
  [
    q(
      "In Python, which symbol is used to multiply two numbers?",
      "*",
      ["x", "#", "&"],
      "Look at the star symbol above the number 8 on your keyboard!",
      "Python uses the asterisk * for multiplication, like 4 * 5 = 20.",
      { mode: "code", badge: "Multiply", lines: ["print(4 * 5)"] }
    ),
    q(
      "In Python, which symbol is used to divide one number by another?",
      "/",
      ["\\", "%", ":"],
      "It is the forward slash symbol!",
      "Python uses the forward slash / for division, like 12 / 4 = 3.0.",
      { mode: "code", badge: "Divide", lines: ["print(12 / 4)"] }
    ),
    q(
      "In Simple Calculator, num1 is 8 and num2 is 5. What does num1 + num2 print?",
      "13",
      ["85", "3", "40"],
      "Both 8 and 5 are integers without quotes!",
      "Since num1 and num2 are numbers, + adds them: 8 + 5 = 13.",
      { mode: "code", badge: "Calculator +", lines: ["num1 = 8", "num2 = 5", "print(num1 + num2)"] }
    ),
    q(
      "In Simple Calculator, num1 is 15 and num2 is 6. What does num1 - num2 print?",
      "9",
      ["21", "90", "156"],
      "Subtract 6 from 15.",
      "The - operator subtracts: 15 - 6 = 9.",
      { mode: "code", badge: "Calculator -", lines: ["num1 = 15", "num2 = 6", "print(num1 - num2)"] }
    ),
    q(
      "In Simple Calculator, num1 is 7 and num2 is 3. What does num1 * num2 print?",
      "21",
      ["10", "4", "73"],
      "Remember * means multiply: 7 times 3.",
      "7 * 3 multiplies 7 and 3 to give 21.",
      { mode: "code", badge: "Calculator *", lines: ["num1 = 7", "num2 = 3", "print(num1 * num2)"] }
    ),
    q(
      "Watch closely! Both \"5\" and \"3\" have quotes around them. What does print(a + b) output?",
      "\"53\"",
      ["8", "15", "2"],
      "Strings cannot be added like math—the + glues text together!",
      "Because \"5\" and \"3\" are strings, + joins them into \"53\".",
      { mode: "code", badge: "Text Joining", lines: ["a = \"5\"", "b = \"3\"", "print(a + b)"] }
    ),
    q(
      "How do you convert typed text from input() into a whole number for math?",
      "Wrap it with int(), like int(input(\"Number: \"))",
      ["Wrap it with str()", "Add extra quotes around it", "Put a # before input()"],
      "Which function stands for integer?",
      "int(input(\"Number: \")) turns typed text into an integer ready for math.",
      { mode: "code", badge: "Convert to int", lines: ["x = int(input(\"Number: \"))", "print(x + 10)"] }
    ),
    q(
      "Lucas enters 20 and 4 into Simple Calculator. What does 20 / 4 print in Python?",
      "5.0",
      ["16", "24", "80"],
      "20 divided by 4 is 5, and Python's / gives a decimal (.0)!",
      "Standard division / in Python gives a float result: 20 / 4 = 5.0.",
      { mode: "code", badge: "Calculator /", lines: ["print(20 / 4)"] }
    ),
    q(
      "What happens in Python if a calculator tries to compute 10 / 0?",
      "ZeroDivisionError — you cannot divide by zero",
      ["It prints 10", "It prints 100", "It prints 0"],
      "In math and Python, dividing by zero is not allowed!",
      "Dividing by 0 raises a ZeroDivisionError, so good calculators check for 0 first.",
      { mode: "code", badge: "Divide by Zero", lines: ["if num2 == 0:", "    print(\"Cannot divide by 0!\")"] }
    ),
    q(
      "What does total print at the end of this short math program?",
      "18",
      ["14", "10", "22"],
      "First add 4 + 5 to get price, then multiply price by 2.",
      "price = 4 + 5 = 9, then total = 9 * 2 = 18.",
      { mode: "code", badge: "Two-Step Math", lines: ["price = 4 + 5", "total = price * 2", "print(total)"] }
    )
  ],

  // ================= WORLD 6: INTRO PLAZA (Q61–70) =================
  [
    q(
      "In the Personal Introduction program, Maya types 9 for age. What does line 2 print?",
      "Next year I will be 10!",
      ["Next year I will be 91!", "Next year I will be age + 1!", "Error"],
      "int(input()) makes age the integer 9, so add 1 to 9!",
      "int(input()) converts \"9\" into 9, so age + 1 equals 10.",
      { mode: "code", badge: "Personal Intro", lines: ["age = int(input(\"Age: \"))", "print(\"Next year I will be\", age + 1, \"!\")"], ioInput: "9" }
    ),
    q(
      "Oliver types Oliver and robotics. What does this Personal Intro print?",
      "Hi, I am Oliver and I love robotics!",
      ["Hi, I am name and I love hobby!", "Oliver robotics", "Hi, I am robotics and I love Oliver!"],
      "Swap name with Oliver and hobby with robotics.",
      "Python fills in name = \"Oliver\" and hobby = \"robotics\" to build the greeting.",
      { mode: "code", badge: "Personal Intro", lines: ["name = input(\"Name: \")", "hobby = input(\"Hobby: \")", "print(\"Hi, I am\", name, \"and I love\", hobby + \"!\")"], ioInput: "Oliver, robotics" }
    ),
    q(
      "Which variable type is best for storing a student's favorite hobby like \"painting\"?",
      "str (string)",
      ["int (integer)", "float (decimal)", "bool (boolean)"],
      "Hobbies are words, and words are stored as text strings.",
      "Words like \"painting\" are stored as strings (str).",
      { mode: "boxes", boxes: [{ name: "hobby", value: "\"painting\"" }] }
    ),
    q(
      "In Personal Intro, why should age use int(input()) while name uses input()?",
      "Because age needs math (like age + 1), while name is text",
      ["Because names are always numbers", "Because input() does not work for numbers", "Because age has decimal points"],
      "Think about which variable we want to add + 1 to!",
      "We do math on age (age + 1), so we convert it to int; name stays text (str).",
      { mode: "code", badge: "Why int()?", lines: ["name = input(\"Name: \")", "age = int(input(\"Age: \"))"] }
    ),
    q(
      "Mia enters grade = 4. What does print(\"Grade:\", grade) display?",
      "Grade: 4",
      ["Grade: grade", "4 Grade:", "Grade:4"],
      "Notice the comma between \"Grade:\" and grade adds a space automatically.",
      "Using a comma in print() separates items with a space: Grade: 4.",
      { mode: "code", badge: "Intro Card", lines: ["grade = 4", "print(\"Grade:\", grade)"] }
    ),
    q(
      "Jack writes: print(\"Hello \" + name). If name is \"Jack\", what prints?",
      "Hello Jack",
      ["HelloJack", "Hello name", "Jack Hello"],
      "Look at the space right after Hello inside \"Hello \".",
      "\"Hello \" already ends with a space, so + joins it cleanly into \"Hello Jack\".",
      { mode: "code", badge: "String +", lines: ["name = \"Jack\"", "print(\"Hello \" + name)"] }
    ),
    q(
      "What happens if you try to combine a string and an int with + like \"Age: \" + 9?",
      "TypeError — you need a comma or str(9) instead of +",
      ["It prints Age: 9", "It prints 99", "It changes 9 into 10"],
      "In Python, + cannot directly glue text and a raw integer together!",
      "Use a comma print(\"Age:\", 9) or str(9) instead of adding text and an integer with +.",
      { mode: "code", badge: "Comma vs +", lines: ["# Fails: \"Age: \" + 9", "# Works: print(\"Age:\", 9)"] }
    ),
    q(
      "Ella types \"reading\" for book_hobby. How many print lines show in this Intro?",
      "3 lines on the screen",
      ["1 line on the screen", "2 lines on the screen", "0 lines on the screen"],
      "Count how many print() commands appear in the program!",
      "There are 3 print() statements, so Python prints 3 separate lines.",
      { mode: "code", badge: "3-Line Intro", lines: ["print(\"=== MY INTRO ===\")", "print(\"Name: Ella\")", "print(\"Hobby: reading\")"] }
    ),
    q(
      "Chloe's Personal Intro prints \"In 2 years I will be 11\". If she is 9 now, which code works?",
      "print(\"In 2 years I will be\", age + 2)",
      ["print(\"In 2 years I will be\", age - 2)", "print(\"In 2 years I will be\", age * 2)", "print(\"In 2 years I will be\", \"age + 2\")"],
      "To find her age 2 years from now, add 2 to age without quotes.",
      "age + 2 computes 9 + 2 = 11, printing \"In 2 years I will be 11\".",
      { mode: "code", badge: "Future Age", lines: ["age = 9"] }
    ),
    q(
      "Why do we print a banner like \"--- ABOUT ME ---\" at the top of Personal Intro?",
      "To make the program's output neat and friendly to read",
      ["Because Python crashes without dashes", "To turn text into numbers", "To speed up the keyboard"],
      "Think about design! Banners make text output look like a clean profile card.",
      "Title banners organize output neatly so users enjoy reading your program.",
      { mode: "code", badge: "Friendly UI", lines: ["print(\"--- ABOUT ME ---\")", "print(\"Coder: Liam\")"] }
    )
  ],

  // ================= WORLD 7: LOGIC LABYRINTH (Q71–80) =================
  [
    q(
      "If score is 85, which message prints in this logical decision?",
      "Gold Star!",
      ["Keep Practicing!", "Both messages print", "Nothing prints"],
      "Check if 85 >= 70 is True or False.",
      "85 >= 70 is True, so Python runs the if branch and prints \"Gold Star!\".",
      { mode: "code", badge: "if / else", lines: ["score = 85", "if score >= 70:", "    print(\"Gold Star!\")", "else:", "    print(\"Keep Practicing!\")"] }
    ),
    q(
      "What boolean value does Python get when checking 5 == 5?",
      "True",
      ["False", "10", "5"],
      "== asks: 'Are these two values equal?'",
      "Since 5 equals 5, 5 == 5 evaluates to True.",
      { mode: "code", badge: "Compare ==", lines: ["print(5 == 5)"] }
    ),
    q(
      "What boolean value does Python get when checking 12 < 8?",
      "False",
      ["True", "4", "20"],
      "< means 'is less than'. Is 12 less than 8?",
      "12 is NOT less than 8, so 12 < 8 is False.",
      { mode: "code", badge: "Less Than <", lines: ["print(12 < 8)"] }
    ),
    q(
      "What symbol does Python use to check if two values are NOT equal?",
      "!=",
      ["==", ">=", "="],
      "An exclamation mark ! followed by = means 'not equal'.",
      "!= checks if two values are different, returning True when they do not match.",
      { mode: "code", badge: "Not Equal !=", lines: ["print(3 != 5)  # True"] }
    ),
    q(
      "Why are the 4 spaces before print(\"You win!\") important inside an if block?",
      "Indentation tells Python that print() belongs inside the if",
      ["Spaces make text look fancy only", "Indentation changes numbers into strings", "Spaces make the screen brighter"],
      "Without indentation, Python doesn't know which lines belong inside the if!",
      "Python uses indentation (usually 4 spaces) to group code inside if, elif, and else.",
      { mode: "code", badge: "Indentation", lines: ["if won == True:", "    print(\"You win!\")"] }
    ),
    q(
      "What punctuation mark MUST go at the end of an if, elif, or else line?",
      "A colon (:)",
      ["A period (.)", "A question mark (?)", "A dollar sign ($)"],
      "Look at the very end of `if score >= 70:`!",
      "Every if, elif, and else header in Python must end with a colon (:).",
      { mode: "code", badge: "Colon :", lines: ["if sunny:", "    print(\"Go outside!\")"] }
    ),
    q(
      "What does elif stand for in Python?",
      "else if (check another condition if the first was False)",
      ["end line forever", "every letter in file", "extra loop input"],
      "Combine the words 'else' and 'if'!",
      "elif means 'else if' — it lets your program check multiple choices in order.",
      { mode: "code", badge: "elif", lines: ["if x == 1: print(\"One\")", "elif x == 2: print(\"Two\")", "else: print(\"Other\")"] }
    ),
    q(
      "When does the else branch run?",
      "Only when all if and elif conditions above it are False",
      ["Always, even if the if branch was True", "Before the if line runs", "Only on Mondays"],
      "else is the backup path when none of the earlier checks matched!",
      "else runs only when every if and elif condition above it is False.",
      { mode: "code", badge: "else Backup", lines: ["if rain:", "    print(\"Umbrella\")", "else:", "    print(\"Sunglasses\")"] }
    ),
    q(
      "If age is 10, what does this condition check print?",
      "Welcome to Grade 4+ Club!",
      ["Come back later!", "Both lines print", "Error"],
      "Check if 10 >= 9 is True or False.",
      "10 >= 9 is True, so it prints \"Welcome to Grade 4+ Club!\".",
      { mode: "code", badge: "Check >= ", lines: ["age = 10", "if age >= 9:", "    print(\"Welcome to Grade 4+ Club!\")", "else:", "    print(\"Come back later!\")"] }
    ),
    q(
      "Why is logic like if / else essential for video games?",
      "It lets the game decide when you win, lose a heart, or level up",
      ["It only paints blue pixels", "It stops keyboards from working", "It turns games into paper books"],
      "Think about what happens when your score reaches a target or hits an obstacle!",
      "Logical decisions let games respond differently based on player scores, guesses, and actions.",
      { mode: "code", badge: "Game Logic", lines: ["if lives == 0:", "    print(\"Game Over\")"] }
    )
  ],

  // ================= WORLD 8: GUESSING ARENA (Q81–90) =================
  [
    q(
      "In the Number Guessing Game, secret is 12 and Maya guesses 7. What prints?",
      "Too low!",
      ["You Win!", "Too high!", "Try letters"],
      "Compare guess (7) with secret (12): is 7 smaller or larger?",
      "7 < 12 is True, so the elif guess < secret branch runs and prints \"Too low!\".",
      { mode: "code", badge: "Guessing Game", lines: ["secret = 12", "guess = 7", "if guess == secret: print(\"You Win!\")", "elif guess < secret: print(\"Too low!\")", "else: print(\"Too high!\")"] }
    ),
    q(
      "In the Number Guessing Game, secret is 9 and Leo guesses 15. What prints?",
      "Too high!",
      ["You Win!", "Too low!", "Secret is 15"],
      "Check both conditions for guess = 15: is 15 == 9? Is 15 < 9?",
      "Both if and elif are False, so the else branch runs and prints \"Too high!\".",
      { mode: "code", badge: "Guessing Game", lines: ["secret = 9", "guess = 15", "if guess == secret: print(\"You Win!\")", "elif guess < secret: print(\"Too low!\")", "else: print(\"Too high!\")"] }
    ),
    q(
      "In the Number Guessing Game, secret is 14 and Emma guesses 14. What prints?",
      "You Win!",
      ["Too low!", "Too high!", "Nothing prints"],
      "Check the very first condition: does 14 == 14?",
      "guess == secret is True (14 == 14), so Python prints \"You Win!\".",
      { mode: "code", badge: "Winning Guess", lines: ["secret = 14", "guess = 14", "if guess == secret: print(\"You Win!\")", "elif guess < secret: print(\"Too low!\")", "else: print(\"Too high!\")"] }
    ),
    q(
      "In our Guessing Game, why do we wrap input() with int() for guess?",
      "So Python can compare guess with secret using < and ==",
      ["To turn the secret into a word", "To hide the keyboard", "Because int() picks random numbers"],
      "Can Python compare text \"7\" < 12 cleanly? No, both must be integers!",
      "int(input(...)) makes guess an integer so it can be compared cleanly against secret.",
      { mode: "code", badge: "Guess Input", lines: ["guess = int(input(\"Guess 1-20: \"))"] }
    ),
    q(
      "Which line checks if the player's guess matches the secret number?",
      "if guess == secret:",
      ["if guess = secret:", "if guess + secret:", "if guess != secret:"],
      "Use double equals == for comparing, and end with a colon!",
      "if guess == secret: checks equality and starts the winning branch.",
      { mode: "code", badge: "Exact Match", lines: ["# Check if guess equals secret"] }
    ),
    q(
      "If secret is 10 and the game says \"Too low!\", what could the next smart guess be?",
      "A bigger number, like 12",
      ["A smaller number, like 2", "The exact same low guess again", "A word instead of a number"],
      "If your guess was too low, should you go higher or lower?",
      "\"Too low!\" tells the player to guess a larger number next.",
      { mode: "code", badge: "Smart Strategy", lines: ["# Clue: Too low! Go higher!"] }
    ),
    q(
      "How many branches run in one turn of an if / elif / else chain?",
      "Exactly one matching branch",
      ["All three branches every time", "Zero branches", "Two random branches"],
      "As soon as one branch is True, Python skips the rest!",
      "Python runs only the first True branch (or else if none are True).",
      { mode: "code", badge: "One Path", lines: ["if a: print(1)", "elif b: print(2)", "else: print(3)"] }
    ),
    q(
      "Ava adds tries = tries + 1 after each guess. What does tries count?",
      "How many guesses the player has made",
      ["The secret number itself", "The screen width", "How many files are open"],
      "Adding 1 each time a guess happens works like a tally counter!",
      "tries = tries + 1 keeps track of total guesses made during the game.",
      { mode: "code", badge: "Count Tries", lines: ["tries = 0", "tries = tries + 1", "print(\"Tries:\", tries)"] }
    ),
    q(
      "If the secret number is between 1 and 20, what happens if someone guesses 25?",
      "Python says Too high! because 25 is greater than any secret 1–20",
      ["Python says You Win!", "Python says Too low!", "The computer restarts"],
      "Trace 25 against secret (1 to 20) in the if / elif / else!",
      "25 is greater than 1–20, so both if and elif are False and else prints \"Too high!\".",
      { mode: "code", badge: "Range Check", lines: ["# secret is between 1 and 20", "guess = 25"] }
    ),
    q(
      "In this 3-tier prize check, score is 65. Which prize does the player win?",
      "Silver Medal",
      ["Gold Trophy", "Bronze Badge", "No prize"],
      "65 >= 80 is False. Check the elif line: is 65 >= 50 True?",
      "65 >= 50 is True, so Python takes the elif branch and prints \"Silver Medal\".",
      { mode: "code", badge: "Prize Tiers", lines: ["score = 65", "if score >= 80: print(\"Gold Trophy\")", "elif score >= 50: print(\"Silver Medal\")", "else: print(\"Bronze Badge\")"] }
    )
  ],

  // ================= WORLD 9: BUG-BUSTER CITADEL (Q91–100) =================
  [
    q(
      "Spot the bug! Why does print(Hello!) crash with a SyntaxError?",
      "Missing quotation marks around Hello!",
      ["print should be written in all caps", "Python does not allow exclamation marks", "Missing a semicolon at the end"],
      "How do we tell Python that Hello! is text?",
      "Text strings must always be wrapped in matching quotes: print(\"Hello!\").",
      { mode: "code", badge: "Debug Print", lines: ["print(Hello!)"] }
    ),
    q(
      "Spot the bug! Oliver gets a TypeError on line 2 when running this. Why?",
      "input() returns text, so it needs int(input(\"Your age? \"))",
      ["age cannot be used inside print()", "+ 1 is not allowed in Python", "The word age is too short"],
      "Look at line 1: what data type does input() return?",
      "input() gives a string; wrap it with int(input(\"Your age? \")) before adding 1.",
      { mode: "code", badge: "Debug Type", lines: ["age = input(\"Your age? \")", "print(age + 1)"] }
    ),
    q(
      "Spot the bug! Why does `if guess = 7` cause a SyntaxError?",
      "It uses = instead of ==, and is missing a colon :",
      ["guess must be uppercase", "if cannot compare with 7", "print(\"Win!\") must be on line 1"],
      "Check both the comparison operator and the end of the if line!",
      "Use == to compare and end the line with a colon: if guess == 7:",
      { mode: "code", badge: "Debug If", lines: ["if guess = 7", "    print(\"Win!\")"] }
    ),
    q(
      "Which check keeps Simple Calculator safe if someone enters 0 for num2?",
      "Check if num2 == 0 before dividing",
      ["Replace / with +", "Put quotes around 0", "Delete the print() line"],
      "Stop division before 0 is used as the divisor!",
      "Checking if num2 == 0 before dividing prevents ZeroDivisionError crashes.",
      { mode: "code", badge: "Safe Division", lines: ["if num2 == 0:", "    print(\"Cannot divide by 0!\")", "else:", "    print(num1 / num2)"] }
    ),
    q(
      "Spot the bug! Why does Python complain with IndentationError here?",
      "The print(\"Awesome!\") line needs 4 spaces of indentation under if",
      ["score cannot equal 100", "Awesome! has too many letters", "if needs parentheses around True"],
      "Look at the start of line 2—it lines up directly under 'if' instead of stepping right!",
      "Code inside an if block must be indented (4 spaces) so Python knows it belongs to the if.",
      { mode: "code", badge: "Debug Indent", lines: ["if score == 100:", "print(\"Awesome!\")"] }
    ),
    q(
      "Spot the bug! Look at the quotes in print(\"Hello!). What is wrong?",
      "There is an opening quote \" without a closing quote \"",
      ["Python forbids the word Hello", "Parentheses are backwards", "The line is too short"],
      "Count the quotation marks around Hello! — they come in pairs!",
      "Every string needs both an opening and closing quote: print(\"Hello!\").",
      { mode: "code", badge: "Missing Quote", lines: ["print(\"Hello!)"] }
    ),
    q(
      "Spot the bug! Why does this print 'Hi name!' instead of 'Hi Maya!'?",
      "name was put inside the quotes as plain text instead of outside",
      ["Maya is spelled wrong", "input() erased Maya", "Python cannot greet people"],
      "Notice where the quotes end around \"Hi name!\"!",
      "To use the variable, keep it outside quotes: print(\"Hi \" + name + \"!\").",
      { mode: "code", badge: "Variable Inside Quotes", lines: ["name = \"Maya\"", "print(\"Hi name!\")"] }
    ),
    q(
      "Spot the bug! Why does `print(\"Ready\"` fail to run?",
      "It is missing the closing parenthesis )",
      ["Ready needs a capital P", "Python cannot print Ready", "It needs two colons ::"],
      "Count the opening ( and closing ) parentheses!",
      "Every opening ( needs a matching closing ): print(\"Ready\").",
      { mode: "code", badge: "Missing )", lines: ["print(\"Ready\""] }
    ),
    q(
      "Spot the bug! Lucas wrote `my name = \"Lucas\"` with a space. How do we fix it?",
      "Replace the space with an underscore: my_name = \"Lucas\"",
      ["Put quotes around my name", "Delete the equals sign =", "Use a dash: my-name"],
      "Python variable names cannot contain spaces.",
      "Use an underscore _ instead of a space: my_name = \"Lucas\".",
      { mode: "code", badge: "Variable Space", lines: ["my name = \"Lucas\""] }
    ),
    q(
      "What does 'debugging' mean when creating interactive programs?",
      "Finding and fixing mistakes (bugs) in your code",
      ["Deleting your whole computer", "Adding insects to a classroom", "Buying a brand new laptop"],
      "Grace Hopper helped popularize this word when fixing a real computer glitch!",
      "Debugging is the skill of testing your code, spotting mistakes, and fixing them.",
      { mode: "code", badge: "Debug Master", lines: ["# Test -> Spot Bug -> Fix -> Run!"] }
    )
  ]
];

function shuffleOptions(correct, distractors) {
  const unique = [];
  for (const d of distractors) {
    if (d !== correct && !unique.includes(d)) unique.push(d);
    if (unique.length === 3) break;
  }
  const raw = [correct, ...unique];
  for (let i = raw.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [raw[i], raw[j]] = [raw[j], raw[i]];
  }
  return {
    options: raw,
    correctIndex: raw.indexOf(correct)
  };
}

export function makeQuestion(worldIndex = 0, qIndex = 0) {
  const world = PRACTICE_WORLDS[worldIndex] || PRACTICE_WORLDS[0];
  const bank = WORLD_QUESTIONS[worldIndex] || WORLD_QUESTIONS[0];
  const item = bank[qIndex % bank.length];
  const { options, correctIndex } = shuffleOptions(item.correct, item.distractors);

  return {
    world,
    prompt: item.prompt,
    options,
    correctIndex,
    hint: item.hint,
    explanation: item.explanation,
    diagramData: item.diagramData
  };
}
