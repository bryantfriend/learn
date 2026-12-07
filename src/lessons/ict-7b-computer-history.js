const scratchEditor = 'https://scratch.mit.edu/projects/editor/';
const frame = (title, mode, lines, extra = {}) => ({ title, mode, lines, ...extra });
const stage = (id, title, start, end, notes, frames) => ({
  id, title, durationMinutes: end - start, timeRange: `${start}–${end} min`, notes, frames
});
const editorLink = { label: 'Open Scratch editor', href: scratchEditor };
const save = 'Save your .sb3 file: File → Save to your computer.';
const picture = (n, alt, caption) => ({
  illustration: { image: `ict-scratch/${n}.jpg`, alt, caption }
});

const generations = [
  {
    id: 'ict-7b-computer-history', title: 'Vacuum Tubes', project: 'Tube Switch',
    goal: 'Model a vacuum tube as a switch with two states.',
    hook: 'How does a tube turn a signal on?',
    observe: ['Find the glowing heater. Predict what the computer loses if a tube fails.'],
    pictures: [
      ['A glass vacuum tube on a test stand', 'The heater helps release electrons from the cathode.'],
      ['A dark lamp beside a bright lamp', 'Two states can represent 0 and 1.']
    ],
    teach: ['A heated cathode releases electrons.', 'The grid can block or allow current.', 'Many tubes meant more heat, electricity and maintenance.'],
    notes: 'Explain that a vacuum tube controls current. Use the lamps as an analogy for a digital signal, then relate ENIAC’s many tubes to power and cooling.',
    setup: ['Start a new project. Keep the cat as the signal indicator.', 'Find Events and Looks.'],
    demo: ['When [0] key pressed → set [ghost] effect to 60 → say [OFF · 0].', 'When [1] key pressed → clear graphic effects → say [ON · 1].'],
    test: ['Press 0, 1, 1, 0. Does the indicator show the right bit each time?', 'Add a green-flag script that always starts at 0.'],
    demoNotes: 'Demonstrate changing the dropdown to the ghost effect. Model one key stack, then have students copy it and change it for the other key. The cat represents the output indicator.',
    question: 'Why did a room full of vacuum tubes need cooling?',
    options: ['Thousands of tubes gave off heat.', 'Each tube was an entire CPU.', 'Cooling gave the tubes a colour display.'],
    answer: 'A', explanation: 'Vacuum tubes used electricity and released heat. Cooling helped prevent overheating.'
  },
  {
    id: 'ict-7b-history-transistors', title: 'Transistors', project: 'Cooler Switch',
    goal: 'Compare two switches that do the same job with different heat costs.',
    hook: 'Same job, smaller switch',
    observe: ['Compare the glass tube with the small transistor.', 'Which would you choose for a crowded cabinet?'],
    pictures: [
      ['A large glass tube next to a small metal transistor', 'Compare the size of the two switch packages.'],
      ['A transistor wired into a small test circuit', 'A transistor can control current in a circuit.']
    ],
    teach: ['A transistor can act as an electronic switch.', 'For similar work, it can use less power and release less heat.', 'The whole computer still needs other parts.'],
    notes: 'Use the images to compare the same switching job. The heat values in the Scratch task are classroom model units.',
    setup: ['In Variables, make Heat.', 'Add: when green flag clicked → set Heat to 0.'],
    demo: ['When [t] key pressed → change Heat by 3 → say [Tube].', 'When [s] key pressed → change Heat by 1 → say [Transistor].'],
    test: ['Reset. Press T five times. Record the heat.', 'Reset. Press S five times. Compare the result.'],
    demoNotes: 'Show the Heat monitor on the stage. Students should compare the same number of jobs. Expected readings: 15 and 5.',
    question: 'Why might a transistor computer need less cooling?',
    options: ['It uses no electricity.', 'Its switches can give off less heat.', 'It needs no other parts.'],
    answer: 'B', explanation: 'Transistors can give off less heat for similar switching work.'
  },
  {
    id: 'ict-7b-history-integrated-circuits', title: 'Integrated Circuits', project: 'Pack a Chip',
    goal: 'Show how multiple connected parts can be arranged on one chip.',
    hook: 'Can you fit the whole circuit on a chip?',
    observe: ['Find the separate components and their wires.', 'Find traces on the chip in the next picture.'],
    pictures: [
      ['Separate electronic components joined by wires', 'Individual parts still have to be connected.'],
      ['Magnified integrated circuit die with patterned traces', 'Components and connections are built together.']
    ],
    teach: ['Components and connections form a circuit.', 'An integrated circuit builds them together on a chip.', 'A chip can perform one job inside a bigger computer.'],
    notes: 'Describe the animation as a model. Real integrated circuits are manufactured together rather than assembled by moving packaged parts onto a chip.',
    setup: ['Paint a backdrop with a chip outline in the centre.', 'Keep the cat as one component. Duplicate it twice after coding the first one.'],
    demo: ['Green flag → go to x: -190 y: 100.', 'When [space] key pressed → glide 1 second to x: -60 y: 0.'],
    test: ['Change the duplicates’ starting positions and destinations. Land all three inside the outline.', 'Draw connections between the destination spots on your backdrop.', 'Click the flag, then press Space.'],
    demoNotes: 'Draw a wide chip outline. Suggested start positions for the duplicates are x: 0 y: 130 and x: 190 y: 100, with destinations x: 0 and 60, both y: 0. Scale the sprites down if they overlap.',
    question: 'What is integrated on an integrated circuit?',
    options: ['The display and the keyboard.', 'The case and the power cable.', 'Components and their connections.'],
    answer: 'C', explanation: 'Circuit components and their connections can be manufactured together on one small chip.'
  },
  {
    id: 'ict-7b-history-microprocessors', title: 'Microprocessors', project: 'Make a Tiny Calculator',
    goal: 'Trace input, memory, processing and output through a simple program.',
    hook: 'What does the chip do?',
    observe: ['Look at the chip and the desktop.', 'Name one job the CPU does and one job another part does.'],
    pictures: [
      ['Ceramic microprocessor package with metal pins', 'A microprocessor puts the CPU on a chip.'],
      ['Early desktop computer with a keyboard and monitor', 'A desktop system still needs input, memory and output.']
    ],
    teach: ['The CPU follows instructions.', 'A microprocessor puts the CPU on one chip.', 'Variables can hold working values in our model.'],
    notes: 'The Intel 4004, introduced in 1971, is an early example. Highlight keyboard input, storing values, computing an answer and displaying output.',
    setup: ['In Variables, make First and Second.', 'Find Ask and wait in Sensing, and the plus block in Operators.'],
    demo: ['Green flag → ask [First number?] and wait → set First to (answer).', 'Ask [Second number?] and wait → set Second to (answer).'],
    test: ['Add say ((First) + (Second)) for 2 seconds.', 'Run 8 and 4. Then try 0 and 7.', 'Point out input, memory, processing and output.'],
    demoNotes: 'Put the round answer reporter into the set block. Each Ask overwrites the Sensing answer, so store First before asking again. The tests should return 12 and 7.',
    question: 'Which part does a microprocessor contain?',
    options: ['The central processing unit.', 'The screen and keyboard.', 'Every component in the computer.'],
    answer: 'A', explanation: 'A microprocessor is a CPU on one chip. A complete computer still needs other components.'
  },
  {
    id: 'ict-7b-history-ai', title: 'Artificial Intelligence', project: 'Trick the Classifier',
    goal: 'Test a shortcut and explain why varied training examples matter.',
    hook: 'What if colour gives the wrong clue?',
    observe: ['Notice the red circles and blue squares.', 'Predict how a colour-only rule will label the red square.'],
    pictures: [
      ['Training cards with red circles and blue squares', 'Every circle in this example set is red.'],
      ['A red square held in front of shape examples', 'A red square breaks the colour shortcut.']
    ],
    teach: ['Some AI systems learn patterns from examples.', 'A model can rely on the wrong clue.', 'The fifth generation highlights AI capabilities.'],
    notes: 'Scratch models a shortcut here with an explicit rule. It does not train a machine-learning model. Discuss which added examples would show why colour is insufficient.',
    setup: ['Keep the cat as your classifier.', 'Under Sensing, find Ask and wait and the Answer reporter.'],
    demo: ['Green flag → ask [Card colour: red or blue?] and wait.', 'If <(answer) = [red]> → say [circle]; else → say [square].'],
    test: ['Run it using a red square, then a blue circle. Which guesses fail?', 'Change the question to “Does it have corners? yes or no”.', 'Change the rule: yes → square; otherwise → circle. Test again.'],
    demoNotes: 'Use only circles and squares in this activity. Make sure students type the matching lowercase prompt responses. Have pairs explain why the revised rule works on these four examples and suggest one case it still cannot handle.',
    question: 'Which new examples expose the colour shortcut?',
    options: ['More red circles.', 'Red squares and blue circles.', 'More blue squares.'],
    answer: 'B', explanation: 'Red squares and blue circles show that colour and shape can vary independently.'
  }
];

export const ictHistoryLessons = generations.map((item, index) => {
  const number = index + 1;
  const [observeImage, teachImage] = item.pictures;
  return {
    id: item.id,
    title: `History of Computers ${number} · ${item.title}`,
    eyebrow: `7B · ICT · Q2 · Lesson ${number} of 5`,
    durationMinutes: 40,
    contentRevision: 1,
    classroomOnly: true,
    catalog: { subjectId: 'ict', grades: [7], classes: ['7b'], quarter: 'Q2', unit: 'Computer history', order: number },
    openingScript: item.goal,
    stages: [
      stage('starter', 'Look and predict', 0, 5, 'Project the illustration. Give students quiet thinking time, then ask pairs to share a prediction.', [
        frame(item.hook, 'pair', item.observe, picture(`${number}-a`, ...observeImage))
      ]),
      stage('teach', 'Explain the technology', 5, 13, item.notes, [
        frame(item.title, 'listen', item.teach, picture(`${number}-b`, ...teachImage))
      ]),
      stage('demo', 'Build together in Scratch', 13, 22, item.demoNotes, [
        frame(`Open Scratch · ${item.project}`, 'listen', item.setup, { resourceLinks: [editorLink] }),
        frame('Snap these blocks together', 'listen', item.demo)
      ]),
      stage('lab', 'Build and test', 22, 36, 'Give students ten minutes to build and test, and four minutes to show a partner and save. Partners can share one computer and take turns controlling the project.', [
        frame(item.project, 'think', item.test, { timerSeconds: 600, resourceLinks: [editorLink] }),
        frame('Show your project to a partner', 'pair', ['Run one test and explain what happened.', save])
      ]),
      stage('exit', 'Check and close', 36, 40, 'Ask for a reason before revealing the answer, then connect one Scratch action to the generation’s technology.', [
        frame(item.question, 'think', [], {
          type: 'question',
          options: item.options.map((label, i) => ({ id: 'ABC'[i], label })),
          answer: item.answer,
          explanation: item.explanation
        }),
        frame('Connect your project to computer history', 'share', ['“I built __________. It helped me understand __________.”'], { final: true })
      ])
    ]
  };
});

