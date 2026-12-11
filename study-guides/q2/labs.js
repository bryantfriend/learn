const min = Math.min;

const models = {
  world: {
    kind: 'water', max: [30, 30],
    simulate(surface, rainfall) {
      const rain = [10, 20, 30][rainfall];
      const infiltration = Math.round(rain * [.7, .45, .15][surface]);
      return [infiltration, rain - infiltration];
    },
    goal: ([, rainfall], [, runoff]) => rainfall === 1 && runoff < 10,
  },
  kit: {
    kind: 'clues', max: [3, 3],
    simulate(task, tool) {
      const found = [[3, 1, 1], [0, 3, 1], [1, 1, 3]][task][tool];
      return [found, 3 - found];
    },
    goal: ([task], [found]) => task === 2 && found === 3,
  },
  enquiry: {
    kind: 'counts', max: [20, 5],
    simulate(days, timing) {
      const n = [1, 3, 5][days];
      const arrival = [12, 15, 14, 17, 12];
      const lunch = [5, 7, 6, 8, 4];
      const isArrival = index => timing === 0 || (timing === 1 && index % 2 === 0);
      const total = arrival.slice(0, n).reduce((sum, number, index) =>
        sum + (isArrival(index) ? number : lunch[index]), 0);
      return [Math.round(10 * total / n) / 10, arrival.slice(0, n).filter((_, i) => isArrival(i)).length];
    },
    goal: ([, timing], [average, samples]) => timing === 0 && samples >= 3 && average >= 12,
  },
  gorge: {
    kind: 'blocks', max: [20, 20],
    simulate(fuel, route) {
      const made = [7, 12, 20][fuel];
      return [made, min(made, [5, 11, 18][route])];
    },
    goal: (_, [, shipped]) => shipped >= 16,
  },
  river: {
    kind: 'water', max: [30, 30],
    simulate(rain, catcher) {
      const moving = [6, 15, 24][rain];
      const caught = min(moving, [0, 8, 16][catcher]);
      return [moving - caught, caught];
    },
    goal: ([rain], [reaching]) => rain === 2 && reaching < 10,
  },
  travel: {
    kind: 'counts', max: [30, 100],
    simulate(group, mode) {
      const count = [[12, 4, 8, 6], [8, 4, 6, 2], [6, 2, 8, 4]][group][mode];
      return [count, Math.round(1000 * count / [30, 20, 20][group]) / 10];
    },
    goal: ([group, mode], [, share]) => group > 0 && mode === 2 && share === 40,
  },
  traffic: {
    kind: 'routes', max: [30, 30],
    simulate(arrival, capacity) {
      const cars = 5 * [2, 4, 6][arrival];
      const served = min(cars, 5 * [2, 4, 6][capacity]);
      return [served, cars - served];
    },
    goal: (_, [served, queued]) => served === 20 && !queued,
  },
  shopping: {
    kind: 'blocks', max: [24, 14],
    simulate(action, uptake) {
      const share = [.25, .5, 1][uptake];
      const avoided = [6, 12, 20][action];
      const cost = [1, 4, 6][action] + Math.ceil([1, 4, 8][action] * share);
      return [Math.floor(avoided * share), cost];
    },
    goal: (_, [avoided, cost]) => avoided >= 10 && cost <= 8,
  },
  buses: {
    kind: 'routes', max: [18, 18],
    simulate(budget, priority) {
      const trips = [6, 12, 18][budget];
      const urban = trips * [2 / 3, 1 / 2, 1 / 3][priority];
      return [urban, trips - urban];
    },
    goal: ([budget], [urban, rural]) => budget === 1 && urban >= 5 && rural >= 5,
  },
  internet: {
    kind: 'clues', max: [30, 30],
    simulate(signal, devices) {
      const connected = min([12, 20, 30][signal], [10, 18, 26][devices]);
      return [connected, 30 - connected];
    },
    goal: (_, [connected]) => connected >= 24,
  },
  air: {
    kind: 'air', max: [80, 100],
    simulate(heat, traffic) {
      const changed = [50, 35, 23][heat] + [30, 20, 12][traffic];
      return [changed, changed + 20];
    },
    goal: ([heat, traffic], [, total]) => heat > 0 && traffic > 0 && total <= 55,
  },
};

const labels = {
  en: { play: 'Play the simulation', read: 'Go deeper', test: 'Check my challenge',
    reset: 'Reset', success: 'Challenge met', retry: 'Keep testing', results: 'Model results',
    model: 'Compare a worked answer', open: 'Jump to simulation' },
  ru: { play: 'Запусти симуляцию', read: 'Изучи подробнее', test: 'Проверить решение',
    reset: 'Сбросить', success: 'Задача решена', retry: 'Продолжай эксперимент', results: 'Результаты модели',
    model: 'Сравнить с примером', open: 'Перейти к симуляции' },
  zh: { play: '动手试试模拟', read: '深入学习', test: '检查挑战结果',
    reset: '重置', success: '挑战成功', retry: '继续尝试', results: '模型结果',
    model: '查看示范答案', open: '跳转到模拟' },
  tr: { play: 'Simülasyonu dene', read: 'Konuyu derinleştir', test: 'Görevi kontrol et',
    reset: 'Sıfırla', success: 'Görev tamamlandı', retry: 'Denemeye devam et', results: 'Model sonuçları',
    model: 'Örnek yanıtla karşılaştır', open: 'Simülasyona geç' },
};

const shapes = {
  water: '<path d="M2 8C2 5 5 2 7 0c2 2 5 5 5 8a5 5 0 0 1-10 0Z"/>',
  clues: '<path d="M3 0h6l4 4v8H3Zm6 0v4h4" fill-rule="evenodd"/><path d="M5 7h6M5 9h5" fill="none" stroke="white" stroke-width=".7"/>',
  counts: '<circle cx="7" cy="2.5" r="2"/><path d="M4 5h6l1 4H9v4H5V9H3Z"/>',
  blocks: '<rect x="1" y="1" width="12" height="11" rx="2"/><path d="M7 1v4m-6 0h12" fill="none" stroke="white" stroke-width=".7"/>',
  routes: '<path d="M1 9V4q0-2 2-2h7q3 0 3 5v2H1Z"/><circle cx="4" cy="10" r="2"/><circle cx="10" cy="10" r="2"/><path d="M3 4h6" stroke="white" stroke-width="1"/>',
  air: '<circle cx="4" cy="4" r="2.7"/><circle cx="10" cy="8" r="3.6"/><circle cx="3" cy="10" r="1.7"/>',
};

export function labLabels(lang) {
  return labels[lang];
}

const illustration = (model, values) => {
  const namespace = 'http://www.w3.org/2000/svg';
  const node = document.createElementNS(namespace, 'svg');
  node.setAttribute('class', 'lab-graphic');
  node.setAttribute('viewBox', '0 0 280 87');
  node.setAttribute('aria-hidden', 'true');
  // The drawing contains only local fixed shapes and numeric positions.
  node.innerHTML = values.map((value, row) => {
    const fraction = value / model.max[row];
    return `<g transform="translate(0 ${row * 42})" class="lab-row lab-row-${row}">
      <rect class="lab-track" x="3" y="7" width="274" height="32" rx="8"/>
      <rect class="lab-fill" x="3" y="7" width="${274 * fraction}" height="32" rx="8"/>
      ${Array.from({ length: 12 }, (_, i) =>
        `<g class="${i + .5 <= fraction * 12 ? 'lab-mark on' : 'lab-mark'}" transform="translate(${14 + i * 22} 16)">${shapes[model.kind]}</g>`).join('')}
    </g>`;
  }).join('');
  return node;
};

export function createLab({ id, copy, lang, state, el, button }) {
  const t = labLabels(lang);
  const model = models[id];
  const [title, intro, controlA, controlB, metrics, mission, success] = copy;
  const controls = [controlA, controlB].map(([label, ...values], axis) => {
    const field = el('fieldset', { class: 'lab-setting' }, [el('legend', {}, [label])]);
    const options = el('div', { class: 'lab-options' });
    values.forEach((value, index) => options.append(button(value, {
      'aria-pressed': String(state[axis] === index), 'data-lab-axis': axis, 'data-lab-value': index,
    }, () => {
      state[axis] = index;
      update();
      feedback.textContent = '';
    })));
    field.append(options);
    return field;
  });
  const results = el('dl', { 'aria-label': t.results, 'aria-live': 'polite', class: 'lab-results' });
  const graphic = el('div', { class: 'lab-display' });
  const feedback = el('p', { role: 'status', class: 'lab-feedback' });
  const check = button(t.test, { class: 'primary', 'data-lab-check': '' }, () => {
    const complete = model.goal(state, model.simulate(...state));
    feedback.textContent = complete ? `${t.success} · ${success}` : `${t.retry} · ${mission}`;
    feedback.dataset.complete = String(complete);
  });
  const reset = button(t.reset, { 'data-lab-reset': '' }, () => {
    state.splice(0, 2, 0, 0);
    update();
    feedback.textContent = '';
  });
  function update() {
    controls.forEach((field, axis) => field.querySelectorAll('button').forEach((control, index) =>
      control.setAttribute('aria-pressed', String(state[axis] === index))));
    const values = model.simulate(...state);
    const formatter = new Intl.NumberFormat(lang === 'zh' ? 'zh-Hans' : lang);
    results.replaceChildren(...metrics.map((label, index) => el('div', {}, [
      el('dt', {}, [label]), el('dd', { 'data-lab-result': index }, [formatter.format(values[index])]),
    ])));
    graphic.replaceChildren(illustration(model, values));
  }
  update();
  return el('section', { class: 'panel simulation', id: 'simulation', 'aria-labelledby': 'simulation-title' }, [
    el('p', { class: 'panel-title' }, [t.play]),
    el('h3', { id: 'simulation-title', tabindex: '-1' }, [title]),
    el('p', { class: 'simulation-intro' }, [intro]),
    el('div', { class: 'lab-controls' }, controls),
    results, graphic,
    el('div', { class: 'lab-challenge' }, [
      el('p', {}, [mission]), el('div', { class: 'lab-actions' }, [check, reset]), feedback,
    ]),
  ]);
}
