const ict = 'https://bryantfriend.github.io/ICT/';
const firstLesson = ict + 'q2/7b/lesson-1/';
const frame = (title, mode, lines, extra = {}) => ({ title, mode, lines, ...extra });
const stage = (id, title, start, end, notes, frames) => ({
  id, title, durationMinutes: end - start, timeRange: `${start}–${end} min`, notes, frames
});

export const ictHistoryLesson = {
  id: 'ict-7b-computer-history',
  title: 'History of Computers 1 · Vacuum Tubes',
  eyebrow: '7B · ICT · Q2 · Lesson 1 of 5',
  durationMinutes: 40,
  classroomOnly: true,
  catalog: { subjectId: 'ict', grades: [7], classes: ['7b'], quarter: 'Q2', unit: 'Computer history', order: 1 },
  openingScript: 'Today you will find out how a vacuum tube acts as a switch and why the engineers who ran ENIAC needed spare tubes and cooling.',
  stages: [
    stage('starter', 'Spot the early computer', 0, 5,
      'Project the ENIAC illustration. Give students 30 seconds to notice details, then one minute to compare observations. Use the person for scale. ENIAC was publicly introduced in 1946. The image is an AI-generated classroom illustration.',
      [
        frame('Could this computer fit on your desk?', 'pair', ['Use the person in the picture to judge its size.', 'Tell a partner one thing you see.'], {
          timerSeconds: 60,
          illustration: { image: 'ict-history-eniac.jpg', alt: 'A person beside tall early-computer cabinets', caption: 'Illustration of an ENIAC-era computer room' }
        })
      ]),
    stage('teach', 'Explain vacuum-tube switching', 5, 15,
      'Use a light switch to introduce two states. In a vacuum tube, a heated cathode supplies electrons and a control grid can allow or block current to the plate. Use the last few minutes to connect the number of tubes to cabinet space, electricity, heat and maintenance.',
      [
        frame('A switch inside a glass tube', 'listen', ['The heated cathode releases electrons.', 'The control grid can allow or block the flow.'], {
          illustration: { image: 'ict-history-tube.jpg', alt: 'Glass vacuum tubes glowing orange', caption: 'Illustration of glowing vacuum tubes' },
          resourceLinks: [{ label: 'Open the vacuum tubes Smart Board lesson', href: firstLesson + 'board.html' }]
        }),
        frame('Why did engineers need spares?', 'pair', ['Imagine thousands of tubes working at once.', 'What happens if a tube fails or the cabinets get too hot?']),
        frame('Two states carry information', 'think', ['If current flows, call it 1. If the grid blocks it, call it 0.', 'Show 0 or 1 with your fingers as the teacher calls out “blocked” or “flowing”.'])
      ]),
    stage('demo', 'Model the lab controls', 15, 21,
      'Allow one minute to open the games on the projector. Model the repair game for about three minutes, then point out the 0 and 1 controls for two minutes. Ask students to predict what happens before you tap. The games are simplified models. Real overheating does not cause a scripted failure at 100%.',
      [
        frame('Watch one repair', 'listen', ['Tap a flashing red tube.', 'Tap Fan when the heat rises.'], {
          resourceLinks: [{ label: 'Demo ENIAC Emergency Repair', href: firstLesson + 'lab.html#repair' }]
        }),
        frame('Try the switch', 'think', ['0 blocks the signal. 1 lets it through.', 'Which button matches the incoming bit?'], {
          resourceLinks: [{ label: 'Demo Inside the Vacuum Tube', href: firstLesson + 'lab.html#tube' }]
        })
      ]),
    stage('lab', 'Play and explain', 21, 36,
      'Allow two minutes for devices and the link, eight minutes for ENIAC and Inside the Vacuum Tube, and five minutes for a replay or a stretch game. Ask students to explain one thing they changed and why it helped. Computer Tycoon reinforces power and cooling trade-offs. Logic Lab extends the switch idea to gates. If a device cannot load the games, pair the student with someone and rotate controls.',
      [
        frame('First play ENIAC and Vacuum Tube', 'think', ['Repair 12 tubes. Keep the heat below 100%.', 'Match 12 incoming bits with 0 or 1.'], {
          timerSeconds: 600,
          resourceLinks: [{ label: 'Open Student Activities', href: firstLesson + 'lab.html' }]
        }),
        frame('Replay or take a new challenge', 'think', ['Logic Lab: match the lamps with the right gate.', 'Computer Tycoon: run jobs and keep your racks cool.'], {
          timerSeconds: 300,
          resourceLinks: [{ label: 'Play Logic Lab', href: firstLesson + 'lab.html#logic' }, { label: 'Play Computer Tycoon', href: firstLesson + 'lab.html#tycoon' }]
        })
      ]),
    stage('exit', 'Check and close', 36, 40,
      'Ask for a spoken explanation before revealing the model answer. Listen for the link between many tubes, energy use, heat and reliability. Give students a minute to explain how a vacuum tube acts as a switch, then follow the room’s sign-out routine.',
      [
        frame('Why did ENIAC need cooling?', 'think', [], {
          type: 'question',
          options: [
            { id: 'A', label: 'Thousands of vacuum tubes gave off heat.' },
            { id: 'B', label: 'Cooling helped the computer display colours.' },
            { id: 'C', label: 'All its parts fit on one chip.' }
          ],
          answer: 'A',
          explanation: 'Thousands of vacuum tubes used electricity and gave off heat. Cooling and spare tubes helped keep early computers running.'
        }),
        frame('Explain one thing a vacuum tube does', 'share', ['“A vacuum tube can __________. ENIAC needed cooling because __________.”'], { final: true })
      ])
  ]
};

const laterGenerations = [
  {
    generation: 2, slug: 'transistors', title: 'Transistors',
    goal: 'Explain why replacing vacuum tubes with transistors could reduce size, power use and heat.',
    hook: 'Same job, different switch',
    warmup: ['Recall one problem with vacuum tubes.', 'Look at the transistor and predict which problem it could help solve.'],
    teachTitle: 'What changed inside the cabinets?',
    teach: ['A transistor can switch current, like a vacuum tube.', 'For comparable work it can use less power and give off less heat.', 'A whole computer still needs many parts and connections.'],
    teachingNotes: 'Project the illustrated cabinets and transistor. Compare one tube with one transistor for the same switching job. Ask which qualities change and which job stays the same. A smaller switch alone did not turn a whole cabinet computer into a desktop machine.',
    demoTitle: 'Build the first comparison row',
    demo: ['Open a document and make two columns: Vacuum tube and Transistor.', 'Add a row called “Heat” and compare the two switches.'],
    labTitle: 'Make a switch comparison',
    lab: ['Add rows for size and power use.', 'Write one design decision: “I would choose a transistor because…”', 'Save your comparison and check it with a partner.'],
    labNotes: 'Allow ten minutes to finish the comparison and five to explain a design decision to a partner. Look for relative comparisons for similar work, rather than exact measurements.',
    check: 'Why might a transistor computer need less cooling?',
    options: ['Its switches can give off less heat.', 'Its CPU is always on one chip.', 'It has no wires or other components.'],
    correct: 'A',
    answer: 'Transistors could give off less heat than tubes doing comparable switching work. The rest of the computer still needed power and space.'
  },
  {
    generation: 3, slug: 'integrated-circuits', title: 'Integrated Circuits',
    goal: 'Explain how an integrated circuit combines components and their connections on a chip.',
    hook: 'Can you shrink a whole circuit?',
    warmup: ['Look at the individual components.', 'Point out what would have to connect them.'],
    teachTitle: 'Move the circuit onto the chip',
    teach: ['Separate parts need connections between them.', 'An integrated circuit builds components and their connections together.', 'Different chips can do different jobs.'],
    teachingNotes: 'Use the illustrated workbench and magnified chip die. Sketch four components connected by lines, then sketch a compact chip model. Explain that the second sketch represents components fabricated together, not a box full of separate packages.',
    demoTitle: 'Draw four connected parts',
    demo: ['Open a drawing or presentation app.', 'Draw four boxes and join them with lines. Label it “Separate components”.'],
    labTitle: 'Redesign your circuit as a chip',
    lab: ['Duplicate your drawing. Move the parts closer and draw a chip outline.', 'Keep the same connections. Label the two drawings.', 'Write one sentence about what integration changes.'],
    labNotes: 'Spend ten minutes on the two drawings and five on comparison. Ask students to point to the same connection in both drawings. The model represents layout and integration, not a fabrication process.',
    check: 'What is integrated in an integrated circuit?',
    options: ['The screen and the keyboard.', 'Components and their connections.', 'The whole computer and its power cable.'],
    correct: 'B',
    answer: 'The chip integrates circuit components and their connections on a small piece of semiconductor material.'
  },
  {
    generation: 4, slug: 'microprocessors', title: 'Microprocessors',
    goal: 'Identify the CPU on a chip and trace input, processing, memory and output.',
    hook: 'What is inside the desktop?',
    warmup: ['Name a part you can see from the outside.', 'Name a part you would find inside.'],
    teachTitle: 'A CPU on one chip',
    teach: ['The CPU follows instructions.', 'A microprocessor puts the CPU on a single chip.', 'A complete computer also needs memory, input and output.'],
    teachingNotes: 'Show the early desktop and microprocessor images. Introduce the Intel 4004 as an early example, released in 1971. Trace a calculation from the keyboard to processing and display, and show that memory can hold working data.',
    demoTitle: 'Trace 8 + 4',
    demo: ['Type 8 + 4 into a calculator app.', 'Name the input, the part that calculates, and the output.'],
    labTitle: 'Make a flow diagram',
    lab: ['Choose a calculation and run it in a calculator app.', 'Draw arrows between Input, CPU and Output. Add Working memory.', 'Swap diagrams and explain one arrow to a partner.'],
    labNotes: 'Allow ten minutes for the demonstration on student devices and the flow diagram, and five minutes for a partner check. Accept input through an on-screen keyboard. Ask which parts are needed beyond the CPU.',
    check: 'What does a microprocessor put on one chip?',
    options: ['The keyboard and display.', 'Every part in the computer.', 'The central processing unit.'],
    correct: 'C',
    answer: 'A microprocessor is a CPU on a chip. Memory, input and output are still needed for a functional computer.'
  },
  {
    generation: 5, slug: 'ai', title: 'Artificial Intelligence',
    goal: 'Explain how training examples can affect a prediction and compare all five generations.',
    hook: 'Why did the computer get it wrong?',
    warmup: ['Think of a time a computer misheard or misidentified something.', 'Suggest what might have made the example difficult.'],
    teachTitle: 'Learn a pattern from examples',
    teach: ['Some AI systems learn patterns from training examples.', 'A system can pick up a shortcut that works on its examples.', 'AI still runs on computers built with modern chips.'],
    teachingNotes: 'Show the speech recognition and shapes illustrations. Tell students that the fifth generation is a classroom way of highlighting AI capabilities. Model a shortcut that mistakes colour for shape. The lab is a model of this idea and uses no AI service or personal data.',
    demoTitle: 'Predict the red square',
    demo: ['Training examples: red circles and blue squares.', 'If the system checks colour alone, what will it call a red square?'],
    labTitle: 'Catch the shortcut',
    lab: ['In a document, list one red square and one blue circle as new examples.', 'Type what the colour rule predicts for each, then write the correct shape.', 'Put all five generations in order. Pick one advance and explain its impact.'],
    labNotes: 'Allow eight minutes for the two predictions and seven for the timeline. Ask partners to compare which advance they chose and what evidence they used. No online AI account is needed.',
    check: 'What training examples expose the colour shortcut?',
    options: ['More red circles and blue squares.', 'Red squares and blue circles.', 'More examples with the shapes covered.'],
    correct: 'B',
    answer: 'Red squares and blue circles break the colour pattern. They help show why a model must pay attention to shape for this task.'
  }
];

export const ictHistoryLessons = [
  ictHistoryLesson,
  ...laterGenerations.map(item => ({
    id: 'ict-7b-history-' + item.slug,
    title: `History of Computers ${item.generation} · ${item.title}`,
    eyebrow: `7B · ICT · Q2 · Lesson ${item.generation} of 5`,
    durationMinutes: 40,
    classroomOnly: true,
    catalog: { subjectId: 'ict', grades: [7], classes: ['7b'], quarter: 'Q2', unit: 'Computer history', order: item.generation },
    openingScript: item.goal,
    stages: [
      stage('starter', 'Observe and predict', 0, 5, 'Project the Smart Board page. Give students quiet thinking time, then ask partners to share one observation or prediction.', [
        frame(item.hook, 'pair', item.warmup, {
          resourceLinks: [{ label: 'Open the illustrated Smart Board lesson', href: `${ict}q2/7b/lesson-${item.generation}/board.html` }]
        })
      ]),
      stage('teach', 'Explain the technology', 5, 15, item.teachingNotes, [
        frame(item.teachTitle, 'listen', item.teach)
      ]),
      stage('demo', 'Model the computer task', 15, 21, 'Show the first step on the projector. Ask a student to explain what to do next before sending the class to their computers.', [
        frame(item.demoTitle, 'listen', item.demo)
      ]),
      stage('lab', 'Complete the computer task', 21, 36, item.labNotes, [
        frame(item.labTitle, 'think', item.lab, { timerSeconds: 900 })
      ]),
      stage('exit', 'Check and close', 36, 40, 'Ask for a reason before revealing the model answer. Invite a student to explain one thing that changed in this generation.', [
        frame(item.check, 'think', [], {
          type: 'question',
          options: item.options.map((label, index) => ({ id: 'ABC'[index], label })),
          answer: item.correct,
          explanation: item.answer
        }),
        frame('Explain the change in one sentence', 'share', ['“This generation introduced __________. That mattered because __________.”'], { final: true })
      ])
    ]
  }))
];

