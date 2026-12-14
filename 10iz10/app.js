'use strict';
// Самодостаточная демонстрация. Режимы времени не зависят от часов устройства.
const $ = (id) => document.getElementById(id);
const fmt = (n) => Number(n).toLocaleString('ru-RU');
const money = (n) => fmt(n) + ' ₽';
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[x],
  );
const icons = {
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18M8 15h1m3 0h1m3 0h1M8 18h1m3 0h1"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  down: '<path d="M12 4v16m7-7-7 7-7-7"/>',
  next: '<path d="m9 6 6 6-6 6"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21c0-4 3-6 7.5-6s7.5 2 7.5 6"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="M6 6l12 12M6 18 18 6"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4m0-4v.25"/>',
  cup: '<path d="M7 3h10v6a5 5 0 0 1-10 0zM7 5H3v2c0 3 2 5 5 5m9-7h4v2c0 3-2 5-5 5m-4 2v5m-5 2h10"/>',
  quiz: '<path d="M21 11a9 8 0 0 1-9 8 11 11 0 0 1-3-.5L4 21l1.2-4.8A8 8 0 0 1 3 11a9 8 0 0 1 18 0Z"/><path d="M10 9a2 2 0 1 1 3 1.7c-.8.5-1 1-1 1.5m0 2.5v.1"/>',
  external: '<path d="M6 18 18 6M6 6h12v12"/>',
  save: '<path d="M5 19h14M12 3v12m-5-5 5 5 5-5"/>',
  bars: '<path d="M5 20v-6m7 6V4m7 16V9" stroke-width="3"/>',
  spark: '<path d="m12 2 2.9 6.5 7.1.9-5.3 4.9 1.5 7.1-6.2-3.7-6.2 3.7 1.5-7.1L2 9.4l7.1-.9Z"/>',
  back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
};
const ico = (key) =>
  `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]}</svg>`;
const logo = '<span class="logo">10<span>ИЗ</span>10</span>';
const brands = '<span class="brands"><b>FONBET</b><i>×</i><b>КХЛ</b></span>';
const clubs = [
  ['Авангард', 'Омск', 'АВГ', 'c92032', '151c2d'],
  ['Ак Барс', 'Казань', 'АКБ', '007a5d', '075041'],
  ['СКА', 'Санкт-Петербург', 'СКА', '1658b0', 'e82548'],
  ['ЦСКА', 'Москва', 'ЦСК', 'd91b38', '0c3874'],
  ['Локомотив', 'Ярославль', 'ЛОК', 'ed203f', '0b2a57'],
  ['Динамо М', 'Москва', 'ДИН', '12469d', '072b72'],
  ['Металлург', 'Магнитогорск', 'ММГ', '14376c', 'eb6126'],
  ['Трактор', 'Челябинск', 'ТРК', '262937', '565c62'],
  ['Спартак', 'Москва', 'СПР', 'e11939', 'a72131'],
  ['Торпедо', 'Нижний Новгород', 'ТОР', '003b79', 'd22c42'],
  ['Салават Юлаев', 'Уфа', 'СЮ', '02965a', '0079c7'],
  ['Сибирь', 'Новосибирск', 'СИБ', '4588cb', '114168'],
  ['Адмирал', 'Владивосток', 'АДМ', '173b65', '638ba4'],
  ['Амур', 'Хабаровск', 'АМР', 'f06028', '152f4c'],
  ['Барыс', 'Астана', 'БАР', '0279c8', '102b66'],
  ['Северсталь', 'Череповец', 'СЕВ', '232930', 'e6a51a'],
  ['Нефтехимик', 'Нижнекамск', 'НХК', '1262aa', '11385a'],
  ['Автомобилист', 'Екатеринбург', 'АВТ', 'bd1028', '1f263b'],
  ['Динамо Мн', 'Минск', 'МН', '2f80ba', '0f2946'],
  ['ХК Сочи', 'Сочи', 'СОЧ', '11345b', 'bd8921'],
  ['Лада', 'Тольятти', 'ЛАД', '1264bb', 'd31239'],
  ['Шанхайские Драконы', 'Шанхай', 'ШД', 'b81624', 'f79924'],
];
const badge = (i) =>
  `<span class="shield" aria-hidden="true" style="--one:#${clubs[i][3]};--two:#${clubs[i][4]}"><b>${clubs[i][2]}</b></span>`;
const dates = [
  '10 января',
  '12 января',
  '19 января',
  '26 января',
  '2 февраля',
  '9 февраля',
  '16 февраля',
  '23 февраля',
  '2 марта',
  '9 марта',
  '16 марта',
];
const month = ['янв', 'фев', 'мар'];
const days = (i) =>
  [0, 0, 0, 0, 0, 0, 1, 1, 1, 1].map((add, m) => {
    const dt = new Date(Date.UTC(2027, 0, 12 + (i - 1) * 7 + add));
    const t = ['17:00', '17:30', '19:00', '19:00', '19:30', '19:30', '15:00', '17:00', '19:00', '19:30'][m];
    return [dt.getUTCDate() + ' ' + month[dt.getUTCMonth()], t];
  });
const matches = (i) =>
  Array.from({ length: 10 }, (_, m) =>
    i === 1 ? [2 * m, 2 * m + 1] : [(2 * m + i - 1) % 22, (2 * m + 6 + i) % 22],
  );
const key = 'ten.ten.v3';
const makeId = () => Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
const session = makeId();
const blank = () => ({
  mode: 'open',
  n: 1,
  seen: false,
  club: null,
  forecasts: {},
  quizzes: {},
  events: [],
});
function read() {
  try {
    return JSON.parse(localStorage.getItem(key)) || blank();
  } catch {
    return blank();
  }
}
let s = read(),
  filter = 'all',
  expanded = false,
  historyTab = 1,
  toastTimer,
  lastClick = 0;
const save = () => {
  try {
    localStorage.setItem(key, JSON.stringify(s));
  } catch {}
};
const n = () => s.n;
const quiz = (i) => window.QUIZ[i - 1];
const ticket = (i) => s.forecasts[i] || (s.forecasts[i] = { picks: Array(10).fill(null), accepted: false });
const count = (f) => f.picks.filter((v) => v !== null).length;
const points = (i) =>
  (s.quizzes[i]?.answers || []).filter((v, j) => quiz(i).questions[j].correct === v).length;
const done = (i) => s.quizzes[i]?.answers.length === 10;
const closed = () => ['closed', 'split', 'finish'].includes(s.mode);
const pending = () => s.mode === 'pending';
const jackpot = (i) => (i === 2 && (n() > 2 || ['carry', 'split'].includes(s.mode)) ? 2 : 1) * 1000000;
const payout = () => s.mode === 'split';
function track(event, attrs = {}) {
  const attempt = s.quizzes[n()];
  const meta = {
    id: makeId(),
    session,
    version: 'demo-2',
    source,
    stage: n(),
    time: new Date().toISOString(),
  };
  if (['quiz_start', 'quiz_answer', 'quiz_complete', 'fact_view'].includes(event) && attempt) {
    meta.attempt = attempt.id;
    meta.season = quiz(n()).season;
  }
  if (event === 'rating_view') {
    const rank = standings().find((r) => r.id === s.club);
    meta.club = s.club;
    meta.place = rank?.place;
  }
  s.events.push({ event, ...meta, ...attrs });
  s.events = s.events.slice(-800);
  save();
}
function toast(msg) {
  clearTimeout(toastTimer);
  $('toast').textContent = msg;
  $('toast').classList.add('visible');
  toastTimer = setTimeout(() => $('toast').classList.remove('visible'), 3200);
}
function jump(id, smooth = true) {
  if (!$(id)) return;
  $(id).scrollIntoView({
    block: 'start',
    behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant',
  });
}
function closeModal() {
  if ($('modal').open) $('modal').close();
  document.body.classList.remove('locked');
}
function modal(title, content, cls = '') {
  const el = $('modal');
  el.className = cls;
  el.innerHTML = `<div class="modal-head"><h2 id="modalTitle">${title}</h2><button class="x" data-act="close" aria-label="Закрыть">${ico('close')}</button></div><div class="modal-body">${content}</div>`;
  if (!el.open) el.showModal();
  document.body.classList.add('locked');
  el.scrollTop = 0;
  el.querySelector('.modal-body').scrollTop = 0;
}
$('modal').addEventListener('close', () => {
  if (!$('modal').open) document.body.classList.remove('locked');
});
$('modal').addEventListener('click', (e) => {
  if (e.target === $('modal')) {
    let b = e.target.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) closeModal();
  }
});
const jumpBtn = (target, txt, cls = '') => `<button class="${cls}" data-go="${target}">${txt}</button>`;
const nav = [
  ['forecast', 'Сделать прогноз'],
  ['quiz', 'Квиз'],
  ['story', 'История сотрудничества'],
  ['rules', 'Правила'],
];
function header() {
  $('head').innerHTML = `<div class="wrap head-inner">
 <button class="brand" data-go="hero" aria-label="10 из 10, на главную">${logo}<span class="divider"></span>${brands}</button>
 <nav>${nav.map(([target, label]) => jumpBtn(target, label)).join('')}</nav>
 <div class="right"><button class="demo" data-act="demo">Демо 18+ ${ico('chev')}</button>
 <button class="burger" data-act="menu" aria-label="Меню">${ico('menu')}</button></div></div>`;
}
function hero() {
  const i = n(),
    has = ticket(i).accepted,
    end = closed(),
    currentQuiz = s.quizzes[i];
  $('hero').innerHTML = `<div class="wrap hero-inner">
 <div class="label"><span class="stage">Тираж №${i}</span><b>Джекпот</b><button aria-label="Как рассчитывается джекпот" data-act="jackpot">${ico('info')}</button></div>
 <h1>${money(jackpot(i))}</h1>
 <div class="deadline">${ico(end ? 'info' : 'clock')}<span>${end ? (payout() ? 'Тираж рассчитан · по 500 000 ₽ четырём победителям' : s.mode === 'finish' ? 'Финал · приём прогнозов завершён' : 'Приём прогнозов закрыт') : has ? 'Прогноз принят · первый матч ' + dates[i] + ' в 17:00 МСК' : 'Прогнозы до <strong>' + dates[i] + ', 17:00 МСК</strong>'}</span></div>
 ${pending() ? '<p class="carry">Сумма может вырасти до 2 000 000 ₽, если в первом тираже никто не угадает 10 из 10.</p>' : s.mode === 'carry' ? '<p class="carry">Включая 1 000 000 ₽ из первого тиража без победителей.</p>' : ''}
 <div class="actions">${jumpBtn('forecast', (has ? 'Мой прогноз' : end ? 'Смотреть матчи' : 'Сделать прогноз') + ico('down'), 'btn red')}${jumpBtn('quiz', ico('quiz') + (done(i) ? 'Мой результат' : currentQuiz ? 'Продолжить квиз' : end ? 'Итоги квиза' : 'Пройти квиз'), 'btn glass')}</div>
 <div class="hero-meta"><button data-act="calendar">${ico('calendar')} Календарь</button><span>${i === 10 ? 'Финальный тираж' : 'Следующий тираж — ' + dates[i]}</span></div>
 <div class="jubilee" aria-label="10 лет на одной линии"><b>10</b><span>лет на<br>одной линии</span></div></div>`;
}
function welcome(second = false) {
  const el = $('welcome');
  el.hidden = s.seen;
  if (el.hidden) return;
  el.innerHTML = `<button class="x" data-act="skip" aria-label="Пропустить знакомство">${ico('close')}</button>
 <div class="welcome-inner">${second ? `<ol><li>Выбирай свой любимый клуб</li><li>Отвечай на вопросы квиза</li><li>Делай прогнозы на 10 матчей недели</li></ol><p>Это твой шанс выиграть 10 миллионов, ведь FONBET и КХЛ — 10 лет на одной линии.</p><small>10 млн ₽ — фонд всей акции. Джекпот тиража №${n()} — ${money(jackpot(n()))}.</small>` : `<h2>Ты попал на «10 из 10»</h2><p>Место, где ты можешь выиграть призы благодаря юбилею партнёрства КХЛ и FONBET.</p>`}</div>
 <div class="welcome-actions"><span class="dots ${second ? 'second' : ''}"></span><button class="btn red" data-act="${second ? 'skip' : 'onboard2'}">${second ? 'К участию' : 'Дальше'} ${ico('arrow')}</button></div>`;
  if (second && !el.classList.contains('floating')) {
    el.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }
}
function resultFor(i, m) {
  const played =
    i < n() ? (pending() && i === n() - 1 ? 4 : 10) : payout() ? 10 : s.mode === 'finish' ? 10 : 0;
  if (m >= played) return null;
  const picks = ticket(i).picks;
  let win = [0, 1, 1, 0, 0, 1, 0, 1, 0, 1][m];
  if (
    m === 9 &&
    (n() > 2 || s.mode === 'carry' || s.mode === 'split') &&
    i === 1 &&
    ticket(i).accepted &&
    picks.slice(0, 9).every((v, k) => v === resultFor(1, k)?.win)
  )
    win = 1 - picks[9];
  const score = win === 0 ? ['3:1', '4:2', '2:1'][m % 3] : ['1:3', '2:4', '1:2'][m % 3];
  return { win, score };
}
function matchRows(i, edit) {
  const f = ticket(i),
    times = days(i);
  return matches(i)
    .map(([a, b], m) => {
      const result = resultFor(i, m),
        sel = edit || f.accepted ? f.picks[m] : null;
      const side = (team, num) => {
        const chosen = sel === num,
          won = result?.win === num;
        const state = chosen ? (result ? (won ? 'hit' : 'miss') : 'chosen') : '';
        const flag = chosen ? ico(result && !won ? 'close' : 'check') : won ? ico('cup') : '';
        return `<button class="team ${state} ${num ? 'away' : ''}" data-pick="${m}-${num}" ${edit ? '' : 'disabled'} aria-pressed="${chosen}" aria-label="${esc(clubs[team][0])}, матч ${m + 1}${chosen ? ', твой выбор' : ''}${won ? ', победитель' : ''}">${badge(team)}<span class="team-info"><b>${clubs[team][0]}</b><small>${clubs[team][1]}</small></span><i class="radio ${won ? 'won' : ''}">${flag}</i></button>`;
      };
      return `<div class="match">${side(a, 0)}<div class="vs"><b>${result ? result.score : times[m][1]}</b><small>${result ? 'Итог' : times[m][0]}</small></div>${side(b, 1)}</div>`;
    })
    .join('');
}
function forecastStatus(i) {
  let played = 0,
    correct = 0,
    f = ticket(i);
  f.picks.forEach((v, m) => {
    let r = resultFor(i, m);
    if (r) {
      played++;
      correct += Number(v === r.win);
    }
  });
  const info =
    played === 10
      ? s.mode === 'finish' && i === 10
        ? 'Итоги на проверке'
        : 'Рассчитан'
      : played
        ? 'В игре'
        : 'Принят';
  const detail = correct === 10 && i === 2 ? '<span>Твоя доля в демо · 500 000 ₽</span>' : '';
  return f.accepted
    ? `<div class="accepted">${ico('check')} <div><b>Прогноз принят · №${i}0710</b><span>${played ? info + ' · верно ' + correct + ' из ' + played + (played < 10 ? ' · ждём ещё ' + (10 - played) : '') : 'Ждём результатов матчей'}</span>${detail}</div></div>`
    : '';
}
function forecast() {
  const i = n(),
    f = ticket(i),
    edit = !closed() && !f.accepted,
    total = edit || f.accepted ? count(f) : 0;
  $('forecast').innerHTML = `<div class="box coupon">
 <div class="row"><div><div class="over">Тираж №${i} <i></i> Джекпот ${money(jackpot(i))}</div><h2>${f.accepted ? 'Мой прогноз' : 'Прогноз на матчи'}</h2></div>
 <div class="counter" style="--fill:${total * 10}%" aria-live="polite"><span>${total}<small>/10</small></span></div></div>
 ${edit ? '<p class="hint">Выбери победителя в каждой паре с учётом овертайма и буллитов.</p>' : f.accepted ? forecastStatus(i) : '<p class="hint">Приём закрыт. Ты не подтвердил прогноз в этом тираже.</p>'}
 <div class="matches">${matchRows(i, edit)}</div>
 ${edit ? `<div class="confirm"><div><b>${total === 10 ? 'Все исходы выбраны' : 'Выбрано ' + total + ' из 10'}</b><small>До ${dates[i]}, 17:00 МСК</small></div><button class="btn red" data-act="submit" ${total !== 10 ? 'disabled' : ''}>Подтвердить прогноз ${ico('arrow')}</button></div>` : ''}
 <button class="line" data-act="line">Линия КХЛ в FONBET ${ico('external')}<small>18+</small></button></div>`;
}
function archives() {
  const items = [],
    quizzes = [];
  for (let i = n() - 1; i >= 1; i--) {
    if (ticket(i).accepted)
      items.push(
        `<details><summary>Тираж №${i} · ${money(jackpot(i))} ${ico('chev')}</summary>${forecastStatus(i)}<div class="matches">${matchRows(i, false)}</div></details>`,
      );
    if (s.quizzes[i]?.answers.length) {
      const q = s.quizzes[i];
      quizzes.push(
        `<details><summary>${quiz(i).season} · ${points(i)} из 10 ${ico('chev')}</summary><p>${done(i) ? 'Квиз пройден' : 'Этап закрыт · ответов ' + q.answers.length + ' из 10'}<br>${clubs[q.club][0]} · +${points(i)} ${plural(points(i))}</p><button class="text-btn" data-review="${i}">Посмотреть ответы ${ico('next')}</button></details>`,
      );
    }
  }
  const list = (name, rows) =>
    rows.length
      ? `<details class="box archive"><summary>${name} <span>${rows.length}</span>${ico('chev')}</summary>${rows.join('')}</details>`
      : '';
  $('past').innerHTML = list('История прогнозов', items);
  $('pastQuiz').innerHTML = list('История квизов', quizzes);
}

// Демонстрационные суммы других болельщиков. Личные очки всегда выводятся из сохранённых ответов.
function standings(mode = filter) {
  const rows = clubs
    .map((c, id) => {
      let base = 0,
        mine = 0;
      for (let i = mode === 'all' ? 1 : n(); i <= n(); i++) {
        base += Math.floor(2510 - ((id * 377 + i * 143) % 1970));
        if (s.quizzes[i]?.club === id) mine += points(i);
      }
      return { id, mine, value: base + mine };
    })
    .sort((a, b) => b.value - a.value || clubs[a.id][0].localeCompare(clubs[b.id][0], 'ru'));
  rows.forEach((v, j) => (v.place = j && rows[j - 1].value === v.value ? rows[j - 1].place : j + 1));
  return rows;
}
function rating() {
  const rows = standings(),
    fav = rows.find((x) => x.id === s.club);
  const line = (r, focus = false) => `<div class="rank ${r.id === s.club ? 'fav' : ''}">
 <span>${r.place}</span>${badge(r.id)}<div><b>${clubs[r.id][0]}</b>${focus ? '<small>Твой вклад · +' + r.mine + '</small>' : ''}</div><b>${fmt(r.value)}</b></div>`;
  $('rating').innerHTML = `<h2>Рейтинг клубов</h2>
 <div class="tabs">${[
   ['all', 'Общий зачёт'],
   ['now', 'Этап №' + n()],
 ]
   .map(([f, t]) => `<button data-filter="${f}" aria-pressed="${filter === f}">${t}</button>`)
   .join('')}</div>
 ${fav ? '<div class="over">Твой клуб</div>' + line(fav, true) : ''}
 <div class="rank-label"><span>Место и клуб</span><span>Баллы</span></div>
 ${rows
   .slice(0, expanded ? rows.length : 5)
   .map((r) => line(r))
   .join('')}
 <button class="more" data-act="more">${expanded ? 'Свернуть' : 'Все клубы (' + clubs.length + ')'} ${ico('chev')}</button>
 <small class="fine">Демо · по одному баллу за верный ответ. При равенстве баллов клубы делят место.</small>`;
}
let stopFact = () => {};
function quizBlock() {
  stopFact();
  const i = n(),
    data = quiz(i),
    user = s.quizzes[i],
    k = user?.answers.length || 0;
  const label = `<div class="over">Этап №${i} <i></i> Сезон ${data.season}</div>`;
  let html = '';
  if (done(i)) {
    const score = points(i);
    html = `${label}<h2 class="score">${score} из 10</h2>
   <b>${score === 10 ? 'Идеальная десятка!' : score >= 7 ? 'Отлично помнишь сезон!' : score > 3 ? 'Хорошая игра!' : 'Спасибо за игру!'}</b>
   <div class="your-club">${badge(user.club)}<b>${clubs[user.club][0]}</b><span>+${score} ${plural(score)}</span></div>
   <p>${i === 10 ? 'Все этапы завершены.' : 'Жди следующего этапа квиза · ' + dates[i]}</p>
   ${jumpBtn('rating', ico('bars') + 'К рейтингу клубов', 'btn white wide')}
   <button class="plain" data-act="share">${ico('save')} Моя карточка</button>
   <button class="plain" data-review="${i}">Посмотреть ответы ${ico('next')}</button>`;
  } else if (closed()) {
    html = `${label}<h2>Квиз завершён</h2><p>${user ? 'Твой вклад в этом этапе · +' + points(i) + ' для клуба «' + clubs[user.club][0] + '». ' : ''}${i < 10 ? 'Следующий квиз откроется ' + dates[i] + '.' : 'Спасибо за участие!'}</p>${jumpBtn('rating', 'К рейтингу клубов', 'btn white wide')}`;
  } else if (user) {
    const q = data.questions[k];
    html = `<div class="row"><b>Вопрос ${k + 1} из 10</b><span>Сезон ${data.season}</span></div><div class="progress">${Array.from({ length: 10 }, (_, j) => `<i class="${j <= k ? 'lit' : ''}"></i>`).join('')}</div>
    ${k === 3 ? `<div class="fact"><b>${ico('spark')} Из истории партнёрства</b>${esc(data.fact)}</div>` : ''}
    <h3>${esc(q.q)}</h3>
    <div class="answers">${q.a.map((a, j) => `<button data-answer="${k}-${j}"><span>${'АБВГ'[j]}</span>${esc(a)}</button>`).join('')}</div>
    <div class="club-foot">${badge(user.club)} ${clubs[user.club][0]} ${!k ? '<button data-act="clubs">Сменить</button>' : ''}</div>`;
  } else {
    html = `<div class="puck"></div>${label}<h2>Клубный квиз</h2>
    <p>Проверь, как ты помнишь сезон, и принеси баллы любимому клубу.</p>
    <div class="quiz-starter"><button class="club-select" data-act="clubs">${s.club !== null ? badge(s.club) + esc(clubs[s.club][0]) : ico('user') + 'Выбери свой клуб'}${ico('chev')}</button>
    <button class="btn white wide" data-act="start">${s.club === null ? 'Пройти квиз' : 'Начать квиз'} ${ico('arrow')}</button>
    <small>10 вопросов · 1 верный ответ = 1 балл клубу</small></div>`;
  }
  $('quiz').innerHTML = `<div class="quiz-box ${user || closed() ? 'active' : 'intro'}">${html}</div>`;
  if (user?.answers.length === 3) {
    const fact = $('quiz').querySelector('.fact');
    if (fact) {
      let visible = false,
        timer;
      const update = () => {
        clearTimeout(timer);
        if (visible && !document.hidden && !user.factViewed) {
          timer = setTimeout(() => {
            if (fact.isConnected && !user.factViewed && n() === i) {
              user.factViewed = true;
              track('fact_view', { fact: i });
              stopFact();
            }
          }, 1000);
        }
      };
      const ob = new IntersectionObserver(
        (entries) => {
          visible = entries.at(-1).intersectionRatio >= 0.5;
          update();
        },
        { threshold: 0.5 },
      );
      document.addEventListener('visibilitychange', update);
      ob.observe(fact);
      stopFact = () => {
        clearTimeout(timer);
        ob.disconnect();
        document.removeEventListener('visibilitychange', update);
      };
    }
  }
}
function plural(x) {
  return x === 1 ? 'балл' : x >= 2 && x <= 4 ? 'балла' : 'баллов';
}
function clubModal(start = false) {
  modal(
    'Выбирай свой любимый клуб',
    `<p>Каждый верный ответ добавляет клубу один балл. После первого ответа сменить клуб можно только в следующем квизе.</p><div class="club-list">${clubs
      .map((c, i) => [i, c])
      .sort((a, b) => a[1][0].localeCompare(b[1][0], 'ru'))
      .map(
        ([i, c]) =>
          `<button data-club="${i}" data-start="${start}" aria-pressed="${s.club === i}">${badge(i)}<span>${esc(c[0])}<small>${c[1]}</small></span>${s.club === i ? ico('check') : ''}</button>`,
      )
      .join('')}</div>`,
    'club-modal',
  );
}
function startQuiz() {
  if (s.club === null) return clubModal(true);
  if (closed() || s.quizzes[n()]) return;
  s.quizzes[n()] = { answers: [], club: s.club, id: makeId(), startedAt: Date.now() };
  track('quiz_start', { club: s.club });
  quizBlock();
  hero();
  jump('quiz', false);
}
function review(i) {
  const q = quiz(i),
    played = s.quizzes[i];
  modal(
    'Сезон ' + q.season + ' · ' + points(i) + ' из 10',
    played.answers
      .map((v, k) => {
        const question = q.questions[k],
          right = question.correct === v;
        return `<div class="review"><b>${k + 1}. ${esc(question.q)}</b>
 <span class="${right ? 'good' : 'wrong'}">${right ? 'Верно' : 'Твой ответ'} · ${esc(question.a[v])}</span>
 ${right ? '' : '<span>Правильный ответ · ' + esc(question.a[question.correct]) + '</span>'}
 <a href="${esc(question.source)}" target="_blank" rel="noopener noreferrer">Источник КХЛ ${ico('external')}</a></div>`;
      })
      .join(''),
  );
}
function story() {
  const q = quiz(historyTab);
  $('story').innerHTML =
    `<div class="history-head"><div class="over">FONBET × КХЛ</div><h2>История сотрудничества</h2></div>
 <div class="season-list">${window.QUIZ.map((row, k) => `<button data-season="${k + 1}" aria-pressed="${k + 1 === historyTab}">${row.season}</button>`).join('')}</div>
 <div class="history-main"><span class="year">${q.season}</span><div><p>${esc(q.fact)}</p><a href="${esc(q.factSource)}" target="_blank" rel="noopener noreferrer">Читать на сайте КХЛ ${ico('external')}</a></div>
 <div class="story-arrows"><button aria-label="Предыдущий сезон" data-season="${historyTab === 1 ? 10 : historyTab - 1}">${ico('back')}</button><button aria-label="Следующий сезон" data-season="${historyTab === 10 ? 1 : historyTab + 1}">${ico('arrow')}</button></div></div>`;
}
const rules = [
  [
    'Как сделать прогноз?',
    'В каждом из десяти матчей укажи победителя с учётом овертайма и буллитов. Проверь свой выбор и подтверди купон до начала первого матча. В этом браузере можно подтвердить один купон на тираж. Изменить принятый прогноз нельзя.',
  ],
  [
    'Как разыгрывается джекпот?',
    'Общий призовой фонд десяти тиражей — 10 000 000 ₽. Каждый тираж добавляет 1 000 000 ₽. Угадай все 10 исходов, чтобы выиграть джекпот. Если победителей несколько, они делят его поровну. Если никто не угадал все исходы, джекпот переходит в следующий тираж после официального расчёта.',
  ],
  [
    'Что происходит в последнем тираже?',
    'Предложение для согласования — если нет 10 из 10, разделить остаток поровну между участниками с лучшим результатом. Если принятых прогнозов нет, решение остаётся за организатором.',
  ],
  [
    'Как поддержать любимый клуб?',
    'Выбери клуб и ответь на 10 вопросов. Каждый верный ответ приносит клубу один балл. Квиз можно продолжить на этом устройстве до конца этапа. Уже набранные баллы сохранятся. Выбрать другой клуб можно до первого ответа в новом этапе. Квиз не влияет на джекпот.',
  ],
  [
    'Как устроен рейтинг?',
    'В зачёте этапа суммируются баллы болельщиков за текущий квиз, в общем зачёте — за все прошедшие и текущий. Клубы с одинаковыми очками делят место. Если двое занимают первое место, следующий клуб будет третьим.',
  ],
  [
    'Какие данные показаны в демоверсии?',
    'Это прототип для согласования, 18+. Время указано по Москве. Расписание, результаты, состав клубов и баллы других болельщиков смоделированы. Деньги не разыгрываются, ставки не принимаются. Прогнозы и результаты квиза сохраняются только в этом браузере. Если очистить данные сайта, история исчезнет. Финальные условия и материалы требуют утверждения организаторами.',
  ],
];
function renderRules() {
  $('rules').innerHTML =
    '<h2>Правила</h2>' +
    rules.map(([t, d]) => `<details><summary>${t}${ico('chev')}</summary><p>${d}</p></details>`).join('');
  $('footer').innerHTML =
    `<div class="wrap"><div class="row">${brands}<button data-act="demo">Сценарии демо ${ico('next')}</button></div><p>18+ · 10 лет на одной линии · Сезон 2026/27</p><small>Демонстрационная версия. Расписание и результаты условные. Призовой фонд всей акции — 10 000 000 ₽.</small></div>`;
}
function calendar() {
  modal(
    'Календарь этапов',
    `<p>Все даты — 2027 год. Закрытие в 17:00 МСК. Время и календарь после 19 января условные.</p>
 ${window.QUIZ.map((q, j) => {
   const i = j + 1,
     current = i === n(),
     future = i > n();
   const f = future
     ? 'Скоро'
     : current
       ? closed()
         ? payout()
           ? 'Рассчитан'
           : 'Приём закрыт'
         : ticket(i).accepted
           ? 'Принят'
           : 'Открыт'
       : pending() && i === 1
         ? 'В игре'
         : 'Рассчитан';
   const z = future
     ? 'Скоро'
     : done(i)
       ? 'Пройден'
       : current && !closed()
         ? s.quizzes[i]
           ? 'Начат'
           : 'Открыт'
         : 'Завершён';
   const cell = (title, status, id) =>
     `<button ${id ? 'data-go="' + id + '"' : 'disabled'}><span>${title}</span><b>${status} ${id ? ico('next') : ''}</b></button>`;
   return `<div class="cal ${current ? 'current' : ''}"><div class="row"><b>Этап №${i}</b><small>${dates[i - 1]} — ${dates[i]}</small></div>
 ${cell('Тираж №' + i, f, current ? 'forecast' : !future && ticket(i).accepted ? 'past' : '')}
 ${cell('Квиз ' + q.season, z, current ? 'quiz' : !future && s.quizzes[i]?.answers.length ? 'pastQuiz' : '')}</div>`;
 }).join('')}`,
    'calendar',
  );
}
function submit() {
  const i = n(),
    f = ticket(i);
  if (closed() || count(f) !== 10 || f.accepted) return;
  modal(
    'Подтвердить прогноз?',
    `<p>Тираж №${i} · джекпот ${money(jackpot(i))}. После подтверждения изменить выбор нельзя.</p>
 <div class="summary-picks">${f.picks.map((v, m) => `<span>${m + 1}. ${clubs[matches(i)[m][v]][0]}</span>`).join('')}</div>
 <div class="note">${ico('info')}<span>Демо 18+. Купон сохранится только в этом браузере. Деньги не разыгрываются.</span></div>
 <button class="btn red wide" data-accept="${i}">Подтвердить 10 исходов ${ico('check')}</button>
 <button class="plain" data-act="close">Вернуться к купону</button>`,
  );
}

function jackpotInfo() {
  modal(
    'Как растёт джекпот',
    `
 <p>10 000 000 ₽ — призовой фонд всех десяти тиражей. Каждый тираж добавляет по миллиону.</p>
 <div class="calc"><div>База тиража №${n()}<b>1 000 000 ₽</b></div><div>Подтверждённый перенос<b>${money(jackpot(n()) - 1000000)}</b></div><div>Джекпот<b>${money(jackpot(n()))}</b></div></div>
 <p>${pending() ? 'Матчи первого тиража ещё идут. Если никто не угадает 10 из 10, после расчёта джекпот вырастет до 2 000 000 ₽.' : payout() ? 'В первом тираже не было победителей. Во втором четыре участника угадали 10 из 10. Каждый получает 500 000 ₽. В третьем тираже снова 1 000 000 ₽.' : 'Победители с 10 из 10 делят джекпот поровну. Если таких нет, вся сумма переходит в следующий тираж после расчёта.'}</p>
 ${jumpBtn('rules', 'Все правила ' + ico('next'), 'btn dark wide')}`,
  );
}
const scenes = [
  ['open', '10 января · Анонс', 'Тираж №1 и квиз 2017/18'],
  ['closed', '12 января · Приём закрыт', '17:00 МСК · перед открытием этапа №2'],
  ['pending', '12 января · Новый этап', 'Тираж №2 и квиз 2018/19. Сыграно 4 матча первого тиража'],
  ['carry', 'Расчёт · Перенос', 'Нет 10 из 10 в тираже №1. Джекпот №2 вырос до 2 млн ₽'],
  ['split', 'Расчёт · Выплата', 'Четыре победителя в тираже №2 получают по 500 000 ₽'],
  ['third', 'Тираж №3 · После выплаты', 'Джекпот снова 1 млн ₽'],
  ['finish', 'Финал · Тираж №10', 'Показать итоги матчей и завершение квиза'],
];
function demo() {
  modal(
    'Сценарии демо',
    `
 <p>Переключай время в прототипе. Твои ответы и прогнозы сохраняются в этом браузере.</p>
 <button class="btn dark wide" data-act="sample">Пример с архивами ${ico('arrow')}</button>
 <small class="fine">Пример готового купона и квиза 8/10. Твои собственные данные сохранятся.</small>
 ${s.original ? '<button class="btn sub wide" data-act="restore">Выйти из примера и вернуть свои данные</button>' : ''}
 <div class="scenes">${scenes.map(([m, t, d]) => `<button data-mode="${m}" aria-pressed="${s.mode === m}"><div>${t}<small>${d}</small></div>${ico(s.mode === m ? 'check' : 'next')}</button>`).join('')}</div>
 <label class="step-select">Открыть другой этап<select id="stage-select">${window.QUIZ.map((q, i) => `<option value="${i + 1}" ${n() === i + 1 ? 'selected' : ''}>№${i + 1} · ${q.season}</option>`).join('')}</select></label>
 <div class="demo-links"><button data-act="social">Переход из публикации КХЛ ${ico('arrow')}</button>
 <button data-act="onboard">Показать знакомство</button><button data-act="events">События аналитики (${s.events.length})</button>
 <button data-act="reset">Начать заново</button></div>`,
  );
}
function sample() {
  const orig = s.original || s;
  s = blank();
  s.original = orig;
  s.club = 0;
  s.seen = true;
  s.forecasts[1] = { accepted: true, picks: [0, 1, 1, 1, 0, 1, 0, 0, 0, 1] };
  s.quizzes[1] = {
    answers: quiz(1).questions.map((q, j) => ([1, 8].includes(j) ? (q.correct + 1) % q.a.length : q.correct)),
    club: 0,
    factViewed: true,
  };
  changeStage('pending');
}
function changeStage(mode, num) {
  const from = n();
  s.mode = mode;
  s.n = num || (['open', 'closed'].includes(mode) ? 1 : mode === 'third' ? 3 : mode === 'finish' ? 10 : 2);
  filter = 'all';
  expanded = false;
  if (n() > from) track('stage_return', { from });
  save();
  closeModal();
  render();
  jump('hero', false);
}
function download(href, name) {
  const link = document.createElement('a');
  link.download = name;
  link.href = href;
  document.body.append(link);
  link.click();
  link.remove();
}
async function share() {
  const q = s.quizzes[n()],
    val = points(n()),
    team = clubs[q.club][0],
    rank = standings('now').find((x) => x.id === q.club);
  modal('Карточка болельщика', '<div id="canvas-host"><p>Готовим карточку…</p></div>', 'card-modal');
  const img = new Image();
  img.src = 'assets/ice.png';
  await Promise.all([img.decode(), document.fonts.ready]);
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1080;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#061425';
  ctx.fillRect(0, 0, 1080, 1080);
  ctx.drawImage(img, 1080 - (img.width * 760) / img.height, 0, (img.width * 760) / img.height, 760);
  let fade = ctx.createLinearGradient(0, 230, 0, 755);
  fade.addColorStop(0, 'rgba(6,20,37,0)');
  fade.addColorStop(1, '#061425');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 230, 1080, 530);
  ctx.fillStyle = '#f01c3c';
  ctx.fillRect(66, 413, 314, 73);
  function label(txt, y, font, color = '#fff', x = 72) {
    ctx.fillStyle = color;
    ctx.font = font;
    ctx.fillText(txt, x, y, 930);
  }
  label('10 ИЗ 10', 110, 'italic 900 68px Athletic');
  label('КЛУБНЫЙ КВИЗ', 463, '700 34px Golos', '#fff', 86);
  label(team.toUpperCase(), 610, 'italic 900 112px Athletic');
  label(
    'Сезон ' + quiz(n()).season + '   /   Этап №' + n() + '   /   ' + val + ' из 10',
    678,
    '500 41px Golos',
    '#c4d5eb',
  );
  label('+' + val, 843, 'italic 900 145px Athletic');
  label(rank.place + ' место', 843, 'italic 900 100px Athletic', '#fff', 465);
  label('Мой вклад', 894, '600 34px Golos', '#c4d5eb');
  label('Баллы клуба   ' + fmt(rank.value), 894, '600 34px Golos', '#c4d5eb', 465);
  label(
    'Обновлено ' +
      new Date().toLocaleString('ru-RU', {
        timeZone: 'Europe/Moscow',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }) +
      ' МСК',
    950,
    '500 27px Golos',
    '#b4c5db',
  );
  label('FONBET × КХЛ     /     10 лет на одной линии', 1014, '700 34px Golos');
  label('ДЕМО', 1014, '600 24px Golos', '#9eb1c5', 914);
  const url = canvas.toDataURL('image/jpeg', 0.92);
  if (!$('canvas-host')) return;
  $('canvas-host').innerHTML =
    '<img alt="Мой вклад в рейтинг клуба" id="cardPreview"><button data-act="download" class="btn red wide">' +
    ico('save') +
    ' Скачать карточку</button>';
  $('cardPreview').src = url;
}
function render() {
  header();
  hero();
  forecast();
  quizBlock();
  rating();
  archives();
  story();
  renderRules();
  welcome();
}
function dismiss() {
  s.seen = true;
  save();
  const el = $('welcome');
  const anchor = $('forecast');
  const top = anchor.getBoundingClientRect().top;
  const keepPosition = !el.hidden && el.getBoundingClientRect().bottom < $('head').offsetHeight;
  el.hidden = true;
  el.classList.remove('floating');
  if (keepPosition) window.scrollBy(0, anchor.getBoundingClientRect().top - top);
}
const actions = {
  close: closeModal,
  skip: dismiss,
  onboard2: () => welcome(true),
  menu: () =>
    modal(
      'Меню',
      `<div class="menu">${nav.map(([target, t]) => jumpBtn(target, t + ico('next'))).join('')}</div><button class="btn dark wide" data-act="calendar">${ico('calendar')} Календарь этапов</button>`,
    ),
  calendar,
  submit: () => {
    track('forecast_submit', { operation: makeId() });
    submit();
  },
  clubs: () => clubModal(),
  start: startQuiz,
  more: () => {
    expanded = !expanded;
    rating();
    if (!expanded) jump('rating');
  },
  demo,
  jackpot: jackpotInfo,
  share: () => share().catch(() => toast('Не удалось создать карточку. Открой портал через браузер.')),
  download: () => {
    download($('cardPreview').src, '10x10-' + n() + '.jpg');
    track('card_download', { template: 'square', club: s.club, season: quiz(n()).season });
  },
  line: () =>
    modal(
      'Хоккейная линия FONBET',
      `<p>18+ · Ты перейдёшь на внешний сайт FONBET в раздел хоккея. Участие в прогнозах и квизах не требует ставки.</p>
 <a class="btn red wide" data-link="line" href="https://fon.bet/sports/hockey" target="_blank" rel="noopener noreferrer">Открыть линию ${ico('external')}</a>`,
    ),
  sample,
  restore: () => {
    s = s.original;
    save();
    closeModal();
    render();
    jump('hero', false);
  },
  onboard: () => {
    s.seen = false;
    save();
    closeModal();
    jump('hero', false);
    welcome();
  },
  reset: () =>
    modal(
      'Начать заново?',
      `<p>Это удалит прогнозы, ответы и журнал демо из этого браузера.</p><button class="btn red wide" data-act="clear">Сбросить демо</button><button class="plain" data-act="close">Отмена</button>`,
    ),
  clear: () => {
    s = blank();
    filter = 'all';
    expanded = false;
    historyTab = 1;
    save();
    closeModal();
    render();
    jump('hero', false);
  },
  social: () => {
    closeModal();
    track('portal_view', { source: 'khl', medium: 'social', campaign: '10x10', target: 'quiz' });
    jump('quiz', false);
  },
  events: () =>
    modal(
      'События аналитики',
      `<p>Локальный журнал. События не отправляются наружу.</p>
 <button class="btn dark wide" data-act="export">Скачать JSON ${ico('save')}</button>
 ${s.events
   .slice(-40)
   .reverse()
   .map(
     ({ event, time, stage, ...rest }) =>
       `<div class="log"><b>${esc(event)}</b> · №${stage} · ${new Date(time).toLocaleTimeString('ru-RU')}<small>${esc(JSON.stringify(rest))}</small></div>`,
   )
   .join('')}`,
    ),
  export: () =>
    download(
      'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(s.events, null, 2)),
      'demo-events.json',
    ),
};
document.addEventListener('change', (e) => {
  if (e.target.id === 'stage-select') {
    const i = +e.target.value;
    changeStage(i === 1 ? 'open' : i === 2 ? 'pending' : i === 3 ? 'third' : 'other', i);
  }
});
document.addEventListener('click', (e) => {
  const el = e.target.closest('button,a,summary');
  if (!el || el.disabled) return;
  const d = el.dataset;
  if (!s.seen && !['onboard2', 'skip'].includes(d.act)) dismiss();
  if (d.act) {
    actions[d.act]();
    return;
  }
  if (d.link === 'line') {
    track('line_click', { target: 'hockey', placement: 'coupon', click_id: makeId() });
    closeModal();
    return;
  }
  if (d.go) {
    if (d.go === 'rating' && n() === 10 && filter !== 'all') {
      filter = 'all';
      rating();
    }
    closeModal();
    if (d.go === 'past' || d.go === 'pastQuiz') {
      const first = $(d.go).querySelector('details');
      if (first) first.open = true;
    }
    jump(d.go);
    return;
  }
  if (d.pick) {
    const [m, choice] = d.pick.split('-').map(Number),
      f = ticket(n());
    if (closed() || f.accepted) return;
    if (!count(f)) track('forecast_start', { match: m + 1 });
    f.picks[m] = choice;
    save();
    forecast();
    if (e.detail === 0) document.querySelector('[data-pick="' + d.pick + '"]').focus({ preventScroll: true });
    return;
  }
  if (d.accept) {
    const f = ticket(n());
    if (+d.accept !== n() || closed() || f.accepted || count(f) !== 10) return;
    f.accepted = true;
    track('forecast_accepted', { coupon: n() + '0710' });
    closeModal();
    forecast();
    hero();
    jump('forecast', false);
    toast('Прогноз принят');
    return;
  }
  if (d.club !== undefined) {
    if (closed() || s.quizzes[n()]?.answers.length) return;
    const changed = s.club !== null && s.club !== +d.club;
    s.club = +d.club;
    if (s.quizzes[n()]) s.quizzes[n()].club = s.club;
    track('club_select', { club: s.club, changed });
    closeModal();
    rating();
    quizBlock();
    if (d.start === 'true') startQuiz();
    return;
  }
  if (d.answer) {
    const [k, v] = d.answer.split('-').map(Number),
      q = s.quizzes[n()];
    if (!q || closed() || k !== q.answers.length || k >= 10 || Date.now() - lastClick < 230) return;
    lastClick = Date.now();
    q.answers.push(v);
    track('quiz_answer', { number: k + 1, club: q.club, correct: v === quiz(n()).questions[k].correct });
    if (done(n()))
      track('quiz_complete', { score: points(n()), club: q.club, durationMs: Date.now() - q.startedAt });
    quizBlock();
    rating();
    hero();
    jump('quiz', false);
    return;
  }
  if (d.review) {
    review(+d.review);
    return;
  }
  if (d.filter) {
    filter = d.filter;
    track('rating_view', { filter });
    rating();
    return;
  }
  if (d.season) {
    historyTab = +d.season;
    story();
    const bar = $('story').querySelector('.season-list'),
      chosen = bar.querySelector('[aria-pressed=true]');
    bar.scrollLeft = chosen.offsetLeft - bar.offsetLeft - bar.clientWidth / 2 + chosen.offsetWidth / 2;
    return;
  }
  if (d.mode) changeStage(d.mode);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !s.seen) dismiss();
});
const params = new URLSearchParams(location.search);
const source = (params.get('utm_source') || 'direct').slice(0, 60);
const target = location.hash.slice(1);
const requested = Number(params.get('stage'));
if (Number.isInteger(requested) && requested > n() && requested === 2) {
  const from = n();
  s.n = requested;
  s.mode = 'pending';
  if (s.seen) track('stage_return', { from });
}
track('portal_view', {
  source,
  medium: (params.get('utm_medium') || '').slice(0, 50),
  campaign: (params.get('utm_campaign') || '').slice(0, 50),
  target: target.slice(0, 30),
});
const directEntry = ['forecast', 'quiz', 'story', 'rules', 'rating'].includes(target);
if (directEntry && !s.seen) $('welcome').classList.add('floating');
render();
if (directEntry) {
  const direct = () => {
    jump(target, false);
    if (requested >= 1 && requested < n())
      toast(
        'Этап №' +
          requested +
          ' завершён. ' +
          (s.quizzes[requested]?.answers.length ? 'Твой результат — ' + points(requested) + ' из 10. ' : '') +
          'Открыт этап №' +
          n(),
      );
    else if (requested > n() && requested <= 10 && Number.isInteger(requested))
      toast('Этап №' + requested + ' откроется ' + dates[requested - 1] + '. Сейчас идёт этап №' + n());
  };
  document.fonts.ready.then(() => requestAnimationFrame(direct));
}
let ratingStage;
new IntersectionObserver(
  (entries) => {
    if (entries.some((e) => e.isIntersecting && e.intersectionRatio >= 0.18) && ratingStage !== n()) {
      ratingStage = n();
      track('rating_view', { filter });
    }
  },
  { threshold: 0.18 },
).observe($('rating'));
