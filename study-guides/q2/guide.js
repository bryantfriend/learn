import { diagram } from './diagrams.js';
import { languages, strings } from './strings.js';
import { createLab, labLabels } from './labs.js';

const root = new URL('./', import.meta.url);
const app = document.querySelector('#app');
const catalogResponse = await fetch(new URL('guides.json', root));
const catalog = await catalogResponse.json();
const guide = catalog.find(({ slug }) => slug === document.body.dataset.guide);
const localeKey = `learn-q2-language-${guide?.slug ?? 'home'}`;
const progressKey = `learn-q2-progress-${guide?.slug}`;
const localeParam = new URLSearchParams(location.search).get('lang');
const get = key => { try { return localStorage.getItem(key); } catch { return null; } };
const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
const validLocale = value => Object.hasOwn(languages, value);
let lang = validLocale(localeParam) ? localeParam : get(localeKey);
let mustChoose = !!guide && !validLocale(lang);
if (!validLocale(lang)) lang = 'en';
if (validLocale(localeParam)) save(localeKey, lang);
let topic = guide?.topics.includes(location.hash.slice(1)) ? location.hash.slice(1) : guide?.topics[0];
let step = 0;
let answers;
try { answers = new Set(JSON.parse(get(progressKey) || '[]')); } catch { answers = new Set(); }
let lastTopic = get(`${progressKey}-topic`);
let t;
let content;
let extraContent;
const labStates = new Map();
let progressText;
let progressMeter;

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  node.append(...children);
  return node;
}
function button(label, attrs, click) {
  const control = el('button', { type: 'button', ...attrs }, [label]);
  control.addEventListener('click', click);
  return control;
}
const link = (label, href, attrs = {}) => el('a', { href, ...attrs }, [label]);
const localizedLink = (path = './') => {
  const url = new URL(path, root);
  if (!mustChoose) url.searchParams.set('lang', lang);
  return url.href;
};
const title = item => `${item.group === '8' ? t.grade8 : item.group} · ${t[item.subject]}`;
const count = () => guide.topics.reduce((sum, id) => sum
  + content[id][2].filter((_, i) => answers.has(`${id}-${i}`)).length, 0);
const total = () => guide.topics.reduce((sum, id) => sum + content[id][2].length, 0);

function updateProgress() {
  const correct = count();
  progressText.textContent = `${correct} / ${total()} · ${correct === total() ? t.complete : t.progress}`;
  progressMeter.value = correct;
}

function chooseLanguage() {
  const dialog = el('dialog', { class: 'language-dialog', 'aria-labelledby': 'language-title' });
  const list = el('div', { class: 'language-options' });
  const prompt = mustChoose
    ? Object.keys(languages).map(code => el('span', { lang: code === 'zh' ? 'zh-Hans' : code }, [strings[code].choose]))
    : [t.choose];
  for (const [code, label] of Object.entries(languages)) {
    list.append(button(label, { lang: code === 'zh' ? 'zh-Hans' : code }, async () => {
      lang = code;
      save(localeKey, code);
      mustChoose = false;
      const url = new URL(location.href);
      url.searchParams.set('lang', code);
      history.replaceState(null, '', url);
      dialog.close();
      await render();
      document.querySelector('#language-button').focus({ preventScroll: true });
    }));
  }
  dialog.append(el('h2', { id: 'language-title' }, prompt), list);
  if (!mustChoose) dialog.append(el('p', {}, [t.switch]));
  dialog.addEventListener('cancel', event => { if (mustChoose) event.preventDefault(); });
  dialog.addEventListener('close', () => dialog.remove());
  document.body.append(dialog);
  dialog.showModal();
}

function topbar() {
  const left = el('div', { class: 'brand' }, [
    link('L', new URL('../../', root).href, { class: 'brand-mark', 'aria-label': 'Learn' }),
    link(t.all, localizedLink(), { class: 'all-guides' }),
  ]);
  return el('header', { class: 'topbar' }, [left,
    button(languages[lang], { id: 'language-button', class: 'language-button',
      'aria-label': `${t.language} · ${languages[lang]}` }, chooseLanguage)]);
}

function handleTopic(id, scroll = true) {
  topic = id;
  step = 0;
  lastTopic = id;
  save(`${progressKey}-topic`, id);
  history.replaceState(null, '', `#${id}`);
  document.querySelector('#topics').replaceWith(topicList());
  const next = topicPanel();
  document.querySelector('#topic-panel').replaceWith(next);
  if (scroll) {
    next.querySelector('h2').focus({ preventScroll: true });
    next.scrollIntoView({ block: 'start' });
  }
}

function topicList() {
  return el('nav', { class: 'topic-list', id: 'topics', 'aria-label': t.topics },
    guide.topics.map(id => {
      const current = id === topic ? { 'aria-current': 'true' } : {};
      return button(content[id][0], { 'data-topic': id, ...current }, () => handleTopic(id));
    }));
}

function explore(id, pages) {
  const controls = el('div', { class: 'step-controls', role: 'group', 'aria-label': t.explore });
  const body = el('div', { class: 'step-body', 'aria-live': 'polite' });
  function showStep() {
    const [label, detail] = pages[step];
    const art = diagram(id, step, t, label);
    body.replaceChildren(art, el('div', { class: 'step-copy' }, [el('h3', {}, [label]), el('p', {}, [detail])]));
    Array.from(controls.children).forEach((control, i) => control.setAttribute('aria-pressed', i === step));
  }
  pages.forEach(([label], i) => controls.append(button(label, { 'data-step': i }, () => {
    step = i;
    showStep();
  })));
  showStep();
  return el('section', { class: 'panel explore', 'aria-labelledby': 'explore-title' }, [
    el('h3', { class: 'panel-title', id: 'explore-title' }, [t.explore]), controls, body,
  ]);
}

const references = {
  internet: [
    ['ITU · Facts and Figures 2026', 'https://www.itu.int/itu-d/reports/statistics/wp-content/uploads/sites/5/2026/11/ITUFactsAndFigures2026.pdf'],
    ['ITU · Global Connectivity Report 2025', 'https://www.itu.int/itu-d/reports/statistics/global-connectivity-report-2025/'],
  ],
  air: [
    ['WHO · Ambient (outdoor) air pollution, 2024', 'https://www.who.int/news-room/fact-sheets/detail/ambient-(outdoor)-air-quality-and-health'],
    ['World Bank · Kyrgyz Republic Air Quality Improvement Project, 2023', 'https://documents1.worldbank.org/curated/en/099110823162535626/pdf/BOSIB05cbf15a606a0b3390dc1bb2c528da.pdf'],
  ],
};
const answerOrders = [[1, 0, 2], [2, 1, 0], [0, 2, 1]];
function check(id, items) {
  return el('section', { class: 'panel quiz', 'aria-labelledby': 'quiz-title' }, [
    el('h3', { class: 'panel-title', id: 'quiz-title' }, [t.quiz]),
    ...items.map(([question, a, b, c, explanation], index) => {
      const key = `${id}-${index}`;
      const solutions = [a, b, c];
      const feedback = el('p', { class: 'feedback', role: 'status' });
      const optionGroup = el('div', { class: 'options' });
      function respond(option, control) {
        const correct = option === index;
        for (const sibling of optionGroup.children) sibling.removeAttribute('data-result');
        control.dataset.result = correct ? 'correct' : 'retry';
        feedback.textContent = `${correct ? t.correct : t.retry} · ${explanation}`;
        if (correct) {
          answers.add(key);
          save(progressKey, JSON.stringify([...answers]));
          updateProgress();
        }
      }
      const variant = (index + id.charCodeAt(0) + id.length) % answerOrders.length;
      answerOrders[variant].forEach(option => {
        const control = button(solutions[option], { 'data-answer': option }, () => respond(option, control));
        if (answers.has(key) && option === index) control.dataset.result = 'correct';
        optionGroup.append(control);
      });
      return el('fieldset', { 'data-question': index }, [el('legend', {}, [question]), optionGroup, feedback]);
    }),
  ]);
}

function topicPanel() {
  const [name, pages, items, [prompt, model]] = content[topic];
  const extra = extraContent[topic];
  const [deepTitle, explanation, example, deepPrompt, deepModel] = extra.lesson;
  const labText = labLabels(lang);
  if (!labStates.has(topic)) labStates.set(topic, [0, 0]);
  const index = guide.topics.indexOf(topic);
  const prev = guide.topics[index - 1];
  const next = guide.topics[index + 1];
  const pager = el('nav', { class: 'pager', 'aria-label': t.topics }, [
    prev ? button(`← ${t.previous}`, {}, () => handleTopic(prev)) : el('span'),
    next ? button(`${t.next} →`, { class: 'primary' }, () => handleTopic(next))
      : link(`${t.another} →`, localizedLink(), { class: 'primary' }),
  ]);
  return el('article', { id: 'topic-panel', 'aria-labelledby': 'topic-title' }, [
    el('h2', { id: 'topic-title', tabindex: '-1' }, [name]),
    button(labText.open, { class: 'simulation-jump' }, () => {
      const target = document.querySelector('#simulation');
      target.querySelector('h3').focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    }),
    explore(topic, pages),
    el('section', { class: 'panel deepen', 'aria-labelledby': 'deepen-title' }, [
      el('p', { class: 'panel-title' }, [labText.read]),
      el('h3', { id: 'deepen-title' }, [deepTitle]),
      el('p', {}, [explanation]), el('p', {}, [example]),
      el('div', { class: 'deepen-exercise' }, [
        el('p', {}, [deepPrompt]),
        el('details', { class: 'deep-answer' }, [
          el('summary', {}, [labText.model]), el('p', {}, [deepModel]),
        ]),
      ]),
    ]),
    createLab({ id: topic, copy: extra.lab, lang, state: labStates.get(topic), el, button }),
    check(topic, items),
    el('section', { class: 'panel application', 'aria-labelledby': 'apply-title' }, [
      el('h3', { class: 'panel-title', id: 'apply-title' }, [t.apply]), el('p', {}, [prompt]),
      el('details', {}, [el('summary', {}, [t.model]), el('p', {}, [model])]),
    ]),
    ...(references[topic] ? [el('section', { class: 'panel' }, [
      el('h3', { class: 'panel-title' }, [t.sources]),
      el('ul', { class: 'sources' }, references[topic].map(([label, url]) => el('li', {}, [
        link(label, url, { lang: 'en' }),
      ]))),
    ])] : []),
    pager,
  ]);
}

function guidePage() {
  progressText = el('span', { id: 'progress-label' });
  progressMeter = el('progress', { 'aria-labelledby': 'progress-label', max: total() });
  updateProgress();
  const start = guide.topics.includes(lastTopic) ? lastTopic : topic;
  return el('main', { class: `guide subject-${guide.subject}` }, [
    el('section', { class: 'hero' }, [
      el('div', { class: 'hero-copy' }, [
        el('p', { class: 'eyebrow' }, [`${t.quarter} / ${t.guides}`]),
        el('h1', {}, [title(guide)]),
        button(lastTopic ? t.continue : t.start, { class: 'primary' }, () => handleTopic(start)),
      ]),
      diagram(guide.topics[0], 0, t, content[guide.topics[0]][1][0][0]),
    ]),
    el('div', { class: 'progress' }, [progressText, progressMeter]),
    el('div', { class: 'study-layout' }, [topicList(), topicPanel()]),
  ]);
}

function indexPage() {
  return el('main', { class: 'guide landing' }, [
    el('section', { class: 'hero' }, [
      el('div', { class: 'hero-copy' }, [
        el('p', { class: 'eyebrow' }, [t.quarter]), el('h1', {}, [t.guides]), el('p', {}, [t.pick]),
      ]), diagram('world', 0, t, t.geo),
    ]),
    el('div', { class: 'guide-grid' }, catalog.map(item => el('a', {
      class: `guide-card subject-${item.subject}`, href: localizedLink(`${item.slug}/`),
    }, [diagram(item.topics[0], 0, t, content[item.topics[0]][1][0][0]),
      el('strong', {}, [title(item)]), el('p', {}, [item.topics.map(id => content[id][0]).join(' · ')])]))),
    link(t.print, './q2-study-guide-qr.pdf', { class: 'print-link' }),
  ]);
}

async function render() {
  t = strings[lang];
  const [original, expanded] = await Promise.all([
    import(`./content/${lang}.js`), guide ? import(`./content/extra-${lang}.js`) : null,
  ]);
  content = original.default;
  extraContent = expanded?.default;
  document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
  document.title = `${guide ? title(guide) + ' | ' : ''}${t.quarter} ${t.guides} | Learn`;
  app.replaceChildren(topbar(), guide ? guidePage() : indexPage());
}

await render();
if (mustChoose) chooseLanguage();
