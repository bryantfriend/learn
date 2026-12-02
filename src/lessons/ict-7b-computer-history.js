const ict = 'https://bryantfriend.github.io/ICT/';
const firstLesson = ict + 'q2/7b/lesson-1/';
const frame = (title, mode, lines, extra = {}) => ({ title, mode, lines, ...extra });
const stage = (id, title, start, end, notes, frames) => ({
  id, title, durationMinutes: end - start, timeRange: `${start}–${end} min`, notes, frames
});

export const ictHistoryLesson = {
  id: 'ict-7b-computer-history',
  title: 'History of Computers',
  eyebrow: '7B · ICT · Q2',
  durationMinutes: 40,
  classroomOnly: true,
  catalog: { subjectId: 'ict', grades: [7], classes: ['7b'], quarter: 'Q2', unit: 'Computer history', order: 1 },
  openingScript: 'Today we will see how the parts inside computers changed over time. Then you will keep a model of an early computer running and find out why engineers needed spare tubes and cooling.',
  stages: [
    stage('starter', 'Spot the early computer', 0, 5,
      'Project the ENIAC illustration. Give students 30 seconds to notice details, then one minute to compare observations. Use the person for scale. ENIAC was publicly introduced in 1946. The image is an AI-generated classroom illustration.',
      [
        frame('Could this computer fit on your desk?', 'pair', ['Use the person in the picture to judge its size.', 'Tell a partner one thing you see.'], {
          timerSeconds: 60,
          illustration: { image: 'ict-history-eniac.jpg', alt: 'A person beside tall early-computer cabinets', caption: 'Illustration of an ENIAC-era computer room' }
        })
      ]),
    stage('teach', 'Teach the five generations', 5, 15,
      'Spend about three minutes on vacuum tubes, four minutes comparing transistors, integrated circuits and microprocessors, and three minutes on AI and oral recall. Model a switch as two states. Explain that an early computer could use many tubes to control current, that the tubes needed power and gave off heat, and that later breakthroughs let designers pack more components into less space. The five-generation framework is a classroom model. AI still uses modern chip-based hardware.',
      [
        frame('1 · Vacuum tubes', 'listen', ['A vacuum tube can switch an electric current.', 'Thousands of tubes needed room, power and cooling.'], {
          illustration: { image: 'ict-history-tube.jpg', alt: 'Glass vacuum tubes glowing orange', caption: 'Illustration of glowing vacuum tubes' },
          resourceLinks: [{ label: 'Open the vacuum tubes Smart Board lesson', href: firstLesson + 'board.html' }]
        }),
        frame('2–4 · From switches to a CPU on a chip', 'listen', ['Transistors replaced bulky tubes.', 'Integrated circuits put many components on one chip.', 'A microprocessor puts the CPU on one chip.']),
        frame('5 · Artificial intelligence', 'pair', ['Some AI systems learn patterns from examples.', 'Name something a computer can recognise today.'], {
          resourceLinks: [{ label: 'Open all five Smart Board lessons', href: ict }]
        })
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
      'Ask for a spoken explanation before revealing the model answer. Listen for the link between many tubes, energy use, heat and reliability. Give students a minute to name one later improvement and explain what it changed, then follow the room’s sign-out routine.',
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
        frame('Name one advance and what it changed', 'share', ['“The __________ helped computers __________.”'], { final: true })
      ])
  ]
};
