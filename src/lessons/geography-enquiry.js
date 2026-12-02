const art = (file, alt, caption) => ({
    image: `geography-enquiry/${file}.jpg`, contain: true, alt,
    caption: `${caption} · AI-generated illustration`
});
const ski = art('winter', 'Skiers and a chairlift on a snowy mountain slope.', 'Scene A · Winter holiday');
const flood = art('flood', 'Cars and a covered three-wheeler surrounded by water on a shopping street.', 'Scene B · Street after rain');
const summer = art('summer', 'Hikers on grassy mountain slopes in summer.', 'A mountain resort in summer');
const crossing = art('crossing', 'Road workers and temporary barriers outside a school.', 'Example of local change · A new school crossing');
const atlas = art('atlas', 'A student uses a world atlas and notebook.', 'Use an atlas to check locations');

const slide = (title, lines, geoArt, mode = 'listen', extra = {}) => ({
    title, lines, geoArt, mode, conceptLayout: 'artwork', ...extra
});
const question = (title, lines, picture, answerText, explanation) =>
    slide(title, lines, picture, 'think', {
        type: 'question', answerText, explanation, responseHint: false, allowHideAnswer: true
    });
const stage = (id, title, start, end, notes, frames) => ({
    id, title, timeRange: `${start}–${end} min`, durationMinutes: end - start, notes, frames
});
const places = [
    ['Paris', 'paris', 'A city skyline with the Eiffel Tower.', 'France, Europe'],
    ['River Ganges', 'ganges', 'Steps and buildings along a broad river.', 'India and Bangladesh, Asia'],
    ['Hollywood', 'hollywood', 'Palm trees and the Hollywood hills.', 'United States, North America'],
    ['Great Barrier Reef', 'reef', 'Turquoise waters and coral formations from above.', 'Australia, Australia/Oceania'],
    ['Mount Snowdon (Yr Wyddfa)', 'snowdon', 'A rocky mountain ridge and green slopes.', 'Wales, United Kingdom, Europe'],
    ['Atacama Desert', 'atacama', 'A dry desert valley with distant mountains.', 'Mainly northern Chile, South America']
];

export const geographyEnquiryLesson = {
    id: 'g7-geography-enquiry',
    title: 'How to Get Good at Geography',
    durationMinutes: 40,
    geoConcept: true,
    catalog: {
        subjectId: 'geography', grades: [7], classes: ['7a', '7b'],
        quarter: 'Q2', unit: 'Quarter 2 · Lesson 3', order: 3
    },
    worksheet: './worksheets/geography-enquiry.html',
    openingScript: 'Teach from textbook unit 1.3, pages 10–11. Bring world atlases and print one Your Turn worksheet per student. The illustrated scenes are classroom stand-ins for textbook photos A and B. Students can complete the local enquiry at home if it needs further research.',
    stages: [
        stage('explorers', 'Think like an explorer', 0, 6,
            'Connect this to the geography kit lesson. Build a list of possible motives for Q1. Ask what preparation each journey would need.', [
                slide('Ibn Battuta', ['The Moroccan traveller spent about 30 years travelling and recorded his journeys.', 'What might have made the risks worth taking?'], art('battuta', 'Illustrated portrait of Ibn Battuta in a caravan setting.', 'Ibn Battuta'), 'pair'),
                slide('Captain James Cook', ['Cook sailed across the Pacific and mapped many places.', 'Who might use the maps he made?'], art('cook', 'Illustrated portrait of James Cook aboard a sailing ship.', 'James Cook')),
                slide('Freya Stark', ['Stark explored and mapped parts of the Middle East and wrote travel books.', 'What might all three explorers have had in common?'], art('stark', 'Illustrated portrait of Freya Stark in a broad-brimmed hat.', 'Freya Stark')),
                slide('Prepare for an enquiry', ['Choose a place, a question and the tools you need.', 'Start at your desk with an atlas or map. In fieldwork, collect evidence outdoors.'], atlas)
            ]),
        stage('locations', 'Find the country and continent', 6, 13,
            'Give pairs about four minutes to use the atlas for Q2. Show the six cards as a rapid check after they have attempted the locations. Accept Australia or Oceania according to the atlas convention. The Ganges continues into Bangladesh, where it is known as the Padma.', [
                slide('Use the atlas index', ['Find each place from worksheet Q2.', 'Locate it on the map. Record the country and continent. A feature can cross a border.'], atlas, 'pair', { timerSeconds: 240, worksheetLink: true }),
                ...places.map(([name, file, alt, location]) =>
                    question(name, ['Where is it?'], art(file, alt, name), location, 'Check the place on a map at country and continent scale.'))
            ]),
        stage('questions', 'Look for clues and ask questions', 13, 24,
            'Use worksheet Q3–5. Give pupils time to record their own answers before discussing causes. In Q4c, distinguish possible responsibility for the cause from responsibility for the response.', [
                slide('A · Winter holiday', ['Why might people choose this place? Why is there snow?', 'How might this place change later in the year?'], ski, 'pair'),
                slide('Compare with summer', ['Which activities might replace skiing when the snow melts?', 'At higher elevations it is generally cooler. Seasonal temperatures affect how long snow stays.'], summer),
                question('B · Study the street', ['What is happening? Why might it be happening? Who might be responsible?'], flood,
                    'Water covers the road and surrounds vehicles. Heavy rain or overwhelmed drains might explain the flooding.',
                    'The scene cannot establish a cause or assign blame. Rainfall records and drainage reports could test explanations. Local authorities or emergency services may help respond.'),
                slide('Write three new questions', ['Try who, what, where, how, why or when.', 'Ask your partner to answer. Which answers need more evidence?'], flood, 'pair', { timerSeconds: 150 })
            ]),
        stage('maths-writing', 'Use numbers and write clearly', 24, 31,
            'Put 12, 19 and 31 mm on the board as a table or line graph. Ask students to identify the trend and calculate the change. Name other measurable examples such as population, temperature and latitude. Discuss when tables, bar charts, pie charts and line graphs help.', [
                question('Read a rainfall trend', ['Three daily rainfall measurements were 12 mm, 19 mm and 31 mm.', 'Describe the trend. Calculate the change from day 1 to day 3.'], flood,
                    'Rainfall increased each day. It rose by 19 mm from day 1 to day 3.',
                    'Subtract 12 from 31 and include the unit. These are practice data and do not describe the pictured scene.'),
                slide('Follow the command word', ['Describe → say what you see or what changed.', 'Calculate → work out a number and include its units.', 'Explain → give a reason and link it to the result.'], ski)
            ]),
        stage('local-change', 'Investigate change near you', 31, 40,
            'Give students time to finish the sheet. For Q6, let them choose a real change they know and distinguish what they can answer now from what they could check by observing, asking someone or comparing maps. Accept different reasonable motives and explanations supported by evidence.', [
                slide('Who is affected by a new crossing?', ['Where is the crossing? How is the street changing?', 'Who is affected? How do they feel? What would help you find out?'], crossing, 'pair'),
                slide('Your Turn', ['Complete any remaining questions. For Q6, choose a change in your area, write questions and answer as many as you can.', 'Share one answer and the evidence behind it.'], crossing, 'think', { worksheetLink: true, timerSeconds: 300 })
            ])
    ]
};
