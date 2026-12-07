const art = (file, alt, caption) => ({
    image: `ironbridge-gorge/${file}.jpg`, contain: true, alt,
    caption: `${caption} · AI-generated illustration`
});
const aerial = art('gorge', 'A single-arch iron bridge crosses a river between wooded slopes and a village.', 'Ironbridge and the River Severn');
const settlers = art('settlement', 'An early farming settlement with timber homes beside a river.', 'Early settlement');
const minerals = art('minerals', 'People dig exposed minerals from a valley slope.', 'Minerals exposed on the slopes');
const boat = art('boats', 'A cargo boat carries pottery and sacks on a river.', 'Goods carried on the Severn');
const charcoal = art('charcoal', 'Workers tend a furnace beside baskets of fuel and ore.', 'Early iron smelting');
const coke = art('coke', 'Workers tending a brick blast furnace.', 'Coalbrookdale ironworks');
const boom = art('industry', 'Factory chimneys and workers moving iron goods on a tramway.', 'Industrial growth in the 18th century');
const bridge = art('bridge', 'People in Georgian dress cross a single-arch iron bridge.', 'The Iron Bridge opens in 1781');
const slopes = art('slopes', 'A narrow road runs between a river and steep valley slopes.', 'Access through the gorge');
const decline = art('decline', 'Closed industrial buildings in a steep valley.', 'Industrial decline');
const preservation = art('preservation', 'Volunteers inspect old brick industrial buildings.', 'Preserving industrial sites');
const tourism = art('tourism', 'A school group visits an open-air museum with a steam engine.', 'Heritage tourism');
const map = {
    image: 'ironbridge-gorge/location.svg', contain: true,
    alt: 'Schematic map of the River Severn and Ironbridge Gorge in Shropshire, with Telford just north of Ironbridge.',
    caption: 'Ironbridge Gorge in Shropshire · Schematic map'
};

const slide = (title, lines, geoArt, extra = {}) => ({
    title, lines, geoArt, mode: 'listen', conceptLayout: 'artwork', ...extra
});
const question = (title, lines, image, answerText, explanation) =>
    slide(title, lines, image, {
        mode: 'think', type: 'question', answerText, explanation, responseHint: false, allowHideAnswer: true
    });
const stage = (id, title, start, end, notes, frames) => ({
    id, title, timeRange: `${start}–${end} min`, durationMinutes: end - start, notes, frames
});

export const ironbridgeGorgeLesson = {
    id: 'g7-ironbridge-gorge',
    title: 'Change in the Ironbridge Gorge',
    durationMinutes: 40,
    geoConcept: true,
    catalog: {
        subjectId: 'geography', grades: [7], classes: ['7a', '7b'],
        quarter: 'Q2', unit: 'Quarter 2 · Lesson 4', order: 4
    },
    worksheet: './worksheets/ironbridge-gorge.html',
    openingScript: 'Teach unit 1.4, textbook pages 12–13. Print the A4 Your Turn worksheet. The historical scenes are illustrations. Use the map to establish location, then track how resources, technology, access and decisions changed what people did in the gorge.',
    stages: [
        stage('locate', 'Find the gorge', 0, 6,
            'Ask students to point to the river and valley sides. Locate Shropshire in England if an atlas is available. For Q2, the town of Ironbridge sits beside the gorge. Telford is the nearest other town shown on the schematic map.', [
                slide('A steep valley with a river', ['What clues show this is a valley?', 'A gorge is a deep, narrow valley with steep sides.'], aerial, { mode: 'pair' }),
                slide('Locate Ironbridge Gorge', ['Use the map to find the county, nation and river.', 'Find the town of Ironbridge and the nearest other town shown.'], map, { worksheetLink: true })
            ]),
        stage('resources', 'Settlement and natural resources', 6, 14,
            'Introduce Q4. In addition to coal, limestone, iron ore and clay, accept wood, fertile soil and the River Severn. A natural resource is something from nature that people can use. Encourage a specific historical use for each of the five chosen resources.', [
                slide('People settle in the gorge', ['By the 8th century, people farmed the slopes.', 'They used soil to grow crops and wood for building and fuel.'], settlers),
                slide('The slopes exposed useful minerals', ['Coal provided fuel. Limestone was used for building and in ironmaking.', 'Iron ore supplied iron. Clay was made into pottery and pipes.'], minerals),
                slide('The river was useful too', ['People used boats to move goods along the Severn and sell them elsewhere.', 'Which five resources would you choose for the worksheet?'], boat, { mode: 'pair' })
            ]),
        stage('industrial-growth', 'From charcoal to cast iron', 14, 23,
            'Compare the fuels. Charcoal comes from wood and coke comes from coal. Smelting extracts iron from ore. Explain how cheaper large-scale production increased output. Connect the smoke and grime to the costs of industrial growth. Historical reference: English Heritage, History of Iron Bridge.', [
                slide('Before 1709', ['Workers heated iron ore with limestone and charcoal in furnaces.', 'Charcoal came from wood, so making it meant cutting down trees.'], charcoal),
                slide('Abraham Darby I changes the fuel', ['In 1709, Darby used coke made from coal to smelt iron commercially at Coalbrookdale.', 'This helped make large-scale cast iron production economical.'], coke),
                slide('The Industrial Revolution', ['New machines, fuels and factories changed how goods were made and how people worked.', 'Local ironworks made wheels, rails, cylinders and cookware. Smoke and grime increased.'], boom),
                slide('1781 · The Iron Bridge opens', ['Abraham Darby III oversaw construction of the first cast iron bridge.', 'The town of Ironbridge grew around it. Its name, and the gorge’s name, come from the bridge.'], bridge)
            ]),
        stage('decline-heritage', 'Why industry declined and tourism grew', 23, 31,
            'Students may assume that the slopes alone caused decline. Ask what made competitors attractive: other areas had similar resources and easier access and room to expand. Connect conservation to new uses for former industrial sites.', [
                question('How could the same slopes help and hinder?', ['Think about mining, transport and space for factories.'], slopes,
                    'Exposed minerals were easier to reach, but the steep valley made travel and expansion harder.',
                    'Other industrial areas had similar resources and easier access, so they could grow and compete more easily.'),
                slide('The 19th century · Industry declines', ['Businesses elsewhere had better access and more space to grow.', 'By the 1960s, most of the old industries in the gorge had gone.'], decline),
                slide('People preserve the industrial sites', ['People chose to protect furnaces, workshops and other remains so visitors could learn from them.'], preservation),
                slide('Today · Heritage tourism', ['Visitors come for the Iron Bridge, museums and industrial sites.', 'School groups can see what work and daily life were like in the past.'], tourism)
            ]),
        stage('your-turn', 'Write the story of change', 31, 40,
            'Give students time to finish Q1–7. For Q7 ask them to use chronological connectives and link at least two changes to their causes. Use the model after students write.', [
                slide('Your Turn', ['Complete the worksheet. Use full sentences for the location and change paragraphs.', 'For the final paragraph, move from early settlement to industry, decline and tourism.'], map, { mode: 'think', worksheetLink: true, timerSeconds: 420 }),
                question('How did people change the gorge?', ['Use a sequence and explain why at least two changes happened.'], tourism,
                    'The gorge changed from a farming area to an ironmaking centre, and later became a visitor destination.',
                    'From the 8th century people farmed the slopes and used the river for transport. In 1709 coke helped ironmaking grow. The Iron Bridge opened in 1781 and a town grew around it. Difficult access made expansion harder, and industry declined. People then preserved the old sites, which now attract visitors.')
            ])
    ]
};
