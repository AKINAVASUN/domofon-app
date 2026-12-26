/* Домофон для iPhone: связь с панелью через брокер MQTT по WebSocket, как у приложения для Android.
 * Пароли и токены хранятся только на этом телефоне (localStorage), в файлах приложения их нет. */
'use strict';

/* ---------- язык ---------- */
const EN = {
  'Движение': 'Motion', 'движение': 'motion', 'Уведомлять о движении у двери': 'Notify about motion at the door', 'Уведомления о движении включены': 'Motion notifications on', 'Уведомления о движении выключены': 'Motion notifications off', 'Не удалось: ': 'Failed: ',
  'Кадра пока нет': 'No frame yet', 'Кадр сохранён': 'Frame saved', 'Сохранить кадр': 'Save frame', 'Во весь экран': 'Full screen',
  'Главная': 'Home', 'Журнал': 'Activity', 'Настройки': 'Settings', 'Домофон': 'Intercom',
  'Панель на связи': 'Panel online', 'Панель не в сети': 'Panel offline', 'Нет связи с брокером': 'No broker connection',
  'Подключение…': 'Connecting…', 'Не вписан токен': 'No token entered', 'Дверь ': 'Door ', 'Смотреть': 'Live view',
  'Открыть ': 'Unlock ', 'Записи': 'Recordings', 'лучше при звонке': 'best during a call', 'Последние события': 'Recent activity',
  'Все': 'See all', 'Вызовов пока не было': 'No calls yet', 'Снимков пока нет': 'No snapshots yet', 'Последний кадр · ': 'Last frame · ',
  'Сегодня': 'Today', 'Вчера': 'Yesterday', 'Все события': 'All', 'Пропущенные': 'Missed', 'Нет событий': 'No events',
  'Видео': 'Video', 'Ответили': 'Answered', 'Пропущен': 'Missed', 'Сброшен на панели': 'Declined on the panel', 'Звонят': 'Ringing',
  'Завершён': 'Ended', 'пропущенный': 'missed', 'Язык': 'Language', 'Тема': 'Theme', 'Как в системе': 'System default',
  'Подключение': 'Connection', 'Токен flespi': 'flespi token', 'Сохранён': 'Saved', 'Не вписан': 'Not entered',
  'Вставьте токен': 'Paste the token', 'Новый токен, чтобы заменить': 'New token to replace it', 'Сохранить и подключиться': 'Save and connect',
  'Адрес брокера (WebSocket)': 'Broker address (WebSocket)', 'Тема': 'Topic', 'Уведомления о звонке': 'Call notifications',
  'Включить уведомления': 'Turn on notifications', 'Выключить уведомления': 'Turn off notifications', 'Включены': 'On', 'Выключены': 'Off',
  'Сначала добавьте приложение на экран «Домой»: кнопка «Поделиться», затем «На экран «Домой»». Уведомления работают только оттуда.':
    'First add the app to the Home Screen: the Share button, then "Add to Home Screen". Notifications work only from there.',
  'Ждём ключ от панели, попробуйте через минуту': 'Waiting for the key from the panel, try again in a minute',
  'Уведомления запрещены в настройках iPhone': 'Notifications are blocked in iPhone Settings',
  'Уведомления включены': 'Notifications on', 'Уведомления выключены': 'Notifications off', 'Не удалось включить уведомления: ': 'Could not turn on notifications: ',
  'Без звука': 'Mute', 'Звук': 'Sound', 'Говорить': 'Talk', 'Закончить': 'Stop talking', 'Открыть': 'Unlock', 'Закрыть': 'Close',
  'Подключение к двери ': 'Connecting to door ', 'В эфире': 'Live', 'Идёт разговор': 'Talking', 'Нет связи': 'No connection',
  'Панель не отдала видео (': 'The panel gave no video (', 'Просмотр закончен': 'Live view ended',
  'Звонят в дверь ': 'Someone is at door ', 'Ответить': 'Answer', 'Открыть дверь ': 'Unlock door ', '?': '?',
  'Отмена': 'Cancel', 'Открываю дверь ': 'Unlocking door ', 'Замок открыт': 'Unlocked', 'Команда открытия выполнена': 'Unlock command done',
  'Панель показывает другую дверь, замок не открыт': 'The panel is showing the other door, not unlocked',
  'Команда дошла поздно или время на телефоне неверное. Замок не открыт': 'The command arrived late or the phone clock is wrong. Not unlocked',
  'Панель не открыла замок (': 'The panel did not unlock (', 'Панель не показала видео, замок не открыт': 'The panel showed no video, not unlocked',
  'Без доступа к микрофону говорить нельзя': 'You cannot talk without microphone access', 'Включаю разговор…': 'Starting talk…',
  'Разговор закончен': 'Talk ended', 'Панель уже разговаривает с другим устройством': 'The panel is already talking to another device',
  'Панель не включила разговор': 'The panel did not start the talk', 'Разговор прерван: звук с телефона не доходил': 'Talk stopped: phone audio was not arriving',
  'Разговор закончен по времени': 'Talk ended on time limit', 'Вызов закончен на панели': 'The call ended on the panel',
  'Видео звонка с двери ': 'Video of the call from door ', 'Запрашиваю ролик у панели…': 'Requesting the video from the panel…',
  'На карте памяти нет ролика этого звонка.': 'The memory card has no video of this call.', 'Загружаю ролик: ': 'Downloading the video: ',
  'Ролик не загрузился до конца. Попробуйте позже.': 'The video did not finish downloading. Try again later.', 'Не удалось прочитать ролик.': 'Could not read the video.',
  'Ролик закончился': 'Video ended', 'Повторить': 'Replay', 'Нет связи с брокером.': 'No connection to the broker.',
  'Ролик пишет сама панель на карту памяти. Если на карте нет ролика этого звонка, показать его нельзя.': 'The panel itself records videos to its memory card. If the card has no video of this call, it cannot be shown.',
  'Ролик': 'Video', 'с': 's', 'Этот iPhone слишком старый для видео: нужна iOS 16.4 или новее.': 'This iPhone is too old for video: iOS 16.4 or newer is needed.',
  'Брокер отказал во входе. Проверьте токен': 'The broker refused sign-in. Check the token', 'О приложении': 'About',
  'Токен хранится только на этом iPhone. Для каждого телефона заведите свой токен flespi с правами только на тему домофона.':
    'The token is stored only on this iPhone. Make a separate flespi token for each phone, limited to the intercom topic.',
  'Брокер': 'Broker', 'Пропущенный звонок, дверь ': 'Missed call, door ', 'Ответили с телефона': 'Answered on a phone',
  'Звонок': 'Call', 'с двери ': 'from door ', 'Нет снимка': 'No snapshot', 'вызов идёт': 'call in progress',
  'Проверить уведомление': 'Test notification', 'Панель отправляет уведомление': 'The panel is sending a notification',
  'После нажатия сверните приложение: через несколько секунд должно прийти уведомление.': 'After tapping, minimize the app: a notification should arrive in a few seconds.',
  'Пароль брокера': 'Broker password', 'Без пароля': 'None', 'Для flespi не нужен, оставьте пустым': 'Not needed for flespi, leave empty',
  'Убрать пароль': 'Remove password', 'Пароль убран, подключаюсь': 'Password removed, connecting', 'Токен flespi или логин': 'flespi token or login',
  'Сохранить': 'Save', 'Сохранено, подключаюсь': 'Saved, connecting', 'Проверьте адрес: он начинается с wss://': 'Check the address: it starts with wss://',
  'Тема: латинские буквы, цифры, - _ /': 'Topic: Latin letters, digits, - _ /', 'Обновить': 'Refresh',
  'Все дни': 'All days', 'Календарь': 'Calendar', 'Выбрать день в календаре': 'Pick a day in the calendar', 'Нет событий в этот день': 'No events on this day',
  'Подтверждение открытия': 'Unlock confirmation', 'Вопрос «Открыть дверь?»': 'Question “Unlock door?”', 'PIN приложения': 'App PIN', 'Без подтверждения': 'No confirmation',
  'Любой, у кого телефон, откроет дверь': 'Anyone holding the phone can open the door', 'Сменить PIN': 'Change PIN',
  'Подтвердите смену способа открытия': 'Confirm the change of unlock method', 'Новый PIN для открытия двери': 'New PIN for unlocking the door',
  'Повторите PIN': 'Repeat the PIN', 'От 4 до 8 цифр': '4 to 8 digits', 'PIN не совпал, способ не изменён': 'PINs did not match, method not changed',
  'Неверный PIN': 'Wrong PIN', 'Много неверных PIN, подождите ': 'Too many wrong PINs, wait ', ' с': ' s', 'Отмена': 'Cancel', 'Подтвердить': 'Confirm', 'Далее': 'Next',
  'Способ открытия: ': 'Unlock method: ', 'Способ не изменён': 'Method not changed', 'Замок не открыт': 'Not unlocked'
};
const S = localStorage;
let LANG = S.getItem('lang') || ((navigator.language || 'ru').startsWith('ru') ? 'ru' : 'en');
const t = s => LANG === 'en' && EN[s] != null ? EN[s] : s;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/* ---------- значки ---------- */
const P = {
  home: 'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z', clock: 'M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 7.9-1', film: 'M3 5h18v14H3zM7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4',
  play: 'M8 5v14l11-7z', mic: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3',
  spk: 'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6', mute: 'M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6',
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4', cloud: 'M7 18a5 5 0 1 1 .7-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18', phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z'
};
const ic = (n, s, fill) => `<svg width="${s || 22}" height="${s || 22}" viewBox="0 0 24 24" fill="${fill ? 'currentColor' : 'none'}" stroke="${fill ? 'none' : 'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;

/* ---------- состояние ---------- */
const st = {
  url: S.getItem('url') || 'wss://mqtt.flespi.io/mqtt', topic: S.getItem('topic') || 'domofon',
  tab: 'home', door: +(S.getItem('door') || 2), filter: 'all',
  link: 'off', why: '', panel: null, calls: JSON.parse(S.getItem('calls') || '[]'), shots: {}, wantShots: {},
  vapid: S.getItem('vapid') || '', seen: +(S.getItem('seen') || 0), ring: null
};
let M = null, retry = 2, retryT = 0;
const T = x => st.topic + '/' + x;
const tok = () => S.getItem('tok') || '';

function connect() {
  clearTimeout(retryT);
  if (M) { M.onstate = null; M.close(); M = null; }
  if (!tok()) { st.link = 'notoken'; render(); return; }
  st.link = 'connecting'; render();
  const m = M = new Mqtt(st.url, { user: tok(), pass: S.getItem('bpass') || '', id: 'iphone-' + Math.random().toString(36).slice(2, 10), keepalive: 45 });
  m.onmessage = onMsg;
  m.onstate = (up, why) => {
    if (m !== M) return;
    if (up && why === 'suback') { st.link = 'denied'; render(); return; }
    if (!up) { st.link = 'off'; render(); retryT = setTimeout(connect, (retry = Math.min(retry * 2, 60)) * 1000); }
  };
  m.connect().then(() => {
    if (m !== M) return;
    retry = 2; st.link = 'up';
    ['status', 'event', 'view', 'snap', 'clip', 'hist', 'vapid'].forEach(x => m.subscribe(T(x), 1));
    m.subscribe(T('media'), 0);
    cmd('hist'); cmd('status');
    render();
  }).catch(e => {
    if (m !== M) return;
    st.link = e.message === 'auth' ? 'auth' : 'off'; st.why = e.message; render();
    if (e.message !== 'auth') retryT = setTimeout(connect, (retry = Math.min(retry * 2, 60)) * 1000);
  });
}
const cmd = c => !!(M && M.up && M.publish(T('cmd'), c, 1));
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') { if (!M || !M.up) { retry = 1; connect(); } else cmd('hist'); }
});

const dec = new TextDecoder();
function onMsg(topic, b) {
  const k = topic.slice(st.topic.length + 1);
  if (k === 'media') return media(b);
  if (k === 'clip') return clipIn(b);
  if (k === 'status') { try { st.panel = JSON.parse(dec.decode(b)); } catch (e) { } render(); return; }
  if (k === 'vapid') { st.vapid = dec.decode(b).trim(); S.setItem('vapid', st.vapid); return; }
  if (k === 'view') { try { viewState(JSON.parse(dec.decode(b))); } catch (e) { } return; }
  if (k === 'event') { try { callEvent(JSON.parse(dec.decode(b))); } catch (e) { } return; }
  if (k === 'snap') { const nl = b.indexOf(10), h = dec.decode(b.subarray(0, nl)).split(' '); setShot(+h[2], +h[1], b.subarray(nl + 1)); return; }
  if (k === 'hist') {
    if (b[0] === 123) {
      try { st.calls = JSON.parse(dec.decode(b)).calls || []; S.setItem('calls', JSON.stringify(st.calls)); } catch (e) { }
      st.calls.slice(0, 8).forEach(c => wantShot(c)); render();
    } else {
      const nl = b.indexOf(10), h = dec.decode(b.subarray(0, nl)).split(' ');
      const key = h[1] + '-' + h[2];
      delete st.wantShots[key];
      if (h[0] === 'S') setShot(+h[1], +h[2], b.subarray(nl + 1)); else { st.shots[key] = ''; render(); }
    }
  }
}

/* снимки: в памяти и в кэше браузера, чтобы не просить панель заново */
const SHOTS = 'domofon-shots';
function setShot(ts, door, jpeg) {
  const key = ts + '-' + door, blob = new Blob([jpeg], { type: 'image/jpeg' });
  st.shots[key] = URL.createObjectURL(blob);
  if (window.caches) caches.open(SHOTS).then(c => c.put('shot/' + key, new Response(blob)));
  render();
}
function wantShot(c) {
  const key = c.ts + '-' + c.door;
  if (key in st.shots || st.wantShots[key]) return;
  st.wantShots[key] = 1;
  const ask = () => { if (!cmd('shot ' + c.ts + ' ' + c.door)) delete st.wantShots[key]; };
  if (!window.caches) return ask();
  caches.open(SHOTS).then(x => x.match('shot/' + key)).then(r => r ? r.blob() : null).then(bl => {
    if (bl) { delete st.wantShots[key]; st.shots[key] = URL.createObjectURL(bl); render(); } else ask();
  }).catch(ask);
}
const shotOf = c => c ? st.shots[c.ts + '-' + c.door] : '';

/* ---------- время ---------- */
const pad = n => (n < 10 ? '0' : '') + n;
const hm = ts => { const d = new Date(ts * 1000); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };
function dayName(ts) {
  const d = new Date(ts * 1000), n = new Date(), y = new Date(Date.now() - 864e5);
  if (d.toDateString() === n.toDateString()) return t('Сегодня');
  if (d.toDateString() === y.toDateString()) return t('Вчера');
  return d.toLocaleDateString(LANG === 'en' ? 'en-GB' : 'ru-RU', { day: 'numeric', month: 'long' });
}
const when = ts => { const dn = dayName(ts); return (dn === t('Сегодня') ? '' : dn + ', ') + hm(ts); };
const stName = s => t({ answered: 'Ответили', missed: 'Пропущен', reset: 'Сброшен на панели', ring: 'Звонят', done: 'Завершён', motion: 'Движение' }[s] || 'Завершён');

/* ---------- экраны ---------- */
function linkText() {
  if (st.link === 'notoken') return [false, t('Не вписан токен')];
  if (st.link === 'connecting') return [false, t('Подключение…')];
  if (st.link === 'auth' || st.link === 'denied') return [false, t('Брокер отказал во входе. Проверьте токен')];
  if (st.link !== 'up') return [false, t('Нет связи с брокером')];
  if (st.panel && st.panel.online === false) return [false, t('Панель не в сети')];
  return [true, t('Панель на связи')];
}
function render() {
  if (st.tab === 'log') { st.seen = Math.max(st.seen, ...st.calls.map(c => c.ts), 0); S.setItem('seen', st.seen); }
  const l = linkText(), missed = st.calls.filter(c => c.st === 'missed' && c.ts > st.seen).length;
  $('nav').innerHTML = [['home', 'Главная', 'home'], ['log', 'Журнал', 'clock'], ['set', 'Настройки', 'gear']].map(x =>
    `<button data-tab="${x[0]}" aria-pressed="${st.tab === x[0]}"><span>${ic(x[2])}${x[0] === 'log' && missed ? '<i>' + missed + '</i>' : ''}</span>${t(x[1])}</button>`).join('');
  ['home', 'log', 'set'].forEach(x => { $('p-' + x).hidden = st.tab !== x; });
  if (st.tab === 'home') home(l); else if (st.tab === 'log') log(); else settings();
}
function home(l) {
  const d = st.door, last = st.calls.find(c => c.door === d), img = shotOf(last);
  const doorCalls = st.calls.filter(c => c.door === d);
  const anyShot = doorCalls.map(shotOf).find(x => x);
  const picCall = img ? last : doorCalls.find(c => shotOf(c));
  const missed = st.calls.filter(c => c.st === 'missed' && c.ts > st.seen);
  $('p-home').innerHTML = `
    <div class="row"><h1 class="grow">${t('Домофон')}</h1><span class="pill"><span class="dot ${l[0] ? 'on' : ''}"></span>${esc(l[1])}</span></div>
    ${missed.length ? `<button class="notice" data-go="log" data-f="missed">${ic('phone')}<span class="grow"><b>${t('Пропущенный звонок, дверь ') + missed[0].door}</b><span class="small muted">${when(missed[0].ts)}</span></span></button>` : ''}
    <div class="shot">${anyShot ? `<img src="${anyShot}" alt="">` : ''}
      <span class="badge">${picCall ? t('Последний кадр · ') + when(picCall.ts) : t('Снимков пока нет')}</span>
      <button class="play" data-live="${d}" aria-label="${t('Смотреть')}">${ic('play', 28, 1)}</button>
      <div class="seg">${[1, 2].map(x => `<button data-door="${x}" aria-pressed="${x === d}">${t('Дверь ') + x}</button>`).join('')}</div>
    </div>
    <div class="tiles">
      <button class="tile main" data-live="${d}">${ic('eye')}${t('Смотреть')}</button>
      <button class="tile" data-open="${d}">${ic('lock')}<span>${t('Открыть ') + d}<br><small class="muted">${d === 1 ? t('лучше при звонке') : ''}</small></span></button>
      <button class="tile" data-go="log">${ic('film')}${t('Записи')}</button>
    </div>
    <div class="row"><h2 class="grow">${t('Последние события')}</h2><button class="small" style="color:var(--accent);font-weight:700" data-go="log">${t('Все')}</button></div>
    ${st.calls.length ? `<div class="thumbs">${st.calls.slice(0, 3).map(c => `<button class="th" data-clip="${c.ts}" data-cd="${c.door}">
      <div class="im">${shotOf(c) ? `<img src="${shotOf(c)}" alt="">` : ''}<span class="tag ${c.st === 'missed' ? 'miss' : ''}">${c.st === 'missed' ? t('пропущенный') : c.st === 'motion' ? t('движение') : t('Дверь ') + c.door}</span><span class="pl">${ic('play', 12, 1)}</span></div>
      <span class="small"><b>${hm(c.ts)}</b> <span class="muted">${dayName(c.ts) === t('Сегодня') ? '' : dayName(c.ts)}</span></span></button>`).join('')}</div>` : `<div class="muted">${t('Вызовов пока не было')}</div>`}
    <button class="statusrow" data-go="set">${ic('cloud', 18)}<span class="grow">${t('Брокер')}: ${esc(st.url.replace(/^wss:\/\//, '').split('/')[0])} · ${esc(l[1])}</span></button>`;
}
const dayKey = ts => { const d = new Date(ts * 1000); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
function log() {
  const f = st.filter, jd = st.jday || '';
  const days = [...new Set(st.calls.map(c => dayKey(c.ts)))];
  if (jd && !days.includes(jd)) days.push(jd);
  const list = st.calls.filter(c => (f === 'all' || (f === 'missed' ? c.st === 'missed' : f === 'motion' ? c.st === 'motion' : c.door === +f)) && (!jd || dayKey(c.ts) === jd));
  let html = `<h1>${t('Журнал')}</h1><div class="chips">${[['all', 'Все события'], ['missed', 'Пропущенные'], ['1', 'Дверь 1'], ['2', 'Дверь 2'], ['motion', 'Движение']].map(x =>
    `<button data-f="${x[0]}" aria-pressed="${f === x[0]}">${x[0] === '1' || x[0] === '2' ? t('Дверь ') + x[0] : t(x[1])}</button>`).join('')}</div>
    <div class="chips"><button data-jday="" aria-pressed="${!jd}">${t('Все дни')}</button>${days.map(k =>
    `<button data-jday="${k}" aria-pressed="${k === jd}">${esc(dayName(new Date(k + 'T12:00').getTime() / 1000))}</button>`).join('')}
    <label class="cal" aria-label="${t('Выбрать день в календаре')}">${ic('clock', 14)}${t('Календарь')}<input type="date" id="jcal" max="${dayKey(Date.now() / 1000)}" value="${jd}"></label></div>`;
  if (!list.length) html += `<div class="muted">${jd ? t('Нет событий в этот день') : t('Нет событий')}</div>`;
  let day = '';
  list.forEach((c, i) => {
    const dn = dayName(c.ts);
    if (dn !== day) { if (day) html += '</div>'; day = dn; html += `<div class="gh">${esc(dn)}</div><div class="card">`; }
    html += `<div class="it"><div class="lt">${shotOf(c) ? `<img src="${shotOf(c)}" alt="">` : ''}</div>
      <div class="grow"><b>${t('Дверь ') + c.door}</b> <span class="muted">${hm(c.ts)}</span><div class="small ${c.st === 'missed' ? 'miss' : 'muted'}">${stName(c.st)}</div></div>
      <button class="vb" data-clip="${c.ts}" data-cd="${c.door}">${ic('play', 14, 1)}${t('Видео')}</button></div>`;
    if (i === list.length - 1) html += '</div>';
  });
  $('p-log').innerHTML = html;
  list.slice(0, 20).forEach(wantShot);
}
function settings() {
  const pushOn = !!S.getItem('push');
  $('p-set').innerHTML = `<h1>${t('Настройки')}</h1>
    <div class="card"><div class="it">${ic('globe')}<span class="grow">${t('Язык')}</span><div class="lang">${[['ru', 'Русский'], ['en', 'English']].map(x => `<button data-lang="${x[0]}" aria-pressed="${LANG === x[0]}">${x[1]}</button>`).join('')}</div></div>
      <div class="it">${ic('eye')}<span class="grow">${t('Тема')}</span><span class="muted small">${t('Как в системе')}</span></div></div>
    <div class="gh">${t('Уведомления о звонке')}</div>
    <div class="card"><div class="it">${ic('bell')}<span class="grow">${t('Уведомления о звонке')}</span><span class="muted small">${pushOn ? t('Включены') : t('Выключены')}</span></div>
      <div class="it" style="flex-direction:column;align-items:stretch">${standalone() ? '' : `<div class="small muted">${t('Сначала добавьте приложение на экран «Домой»: кнопка «Поделиться», затем «На экран «Домой»». Уведомления работают только оттуда.')}</div>`}
      <button class="btn ${pushOn ? '' : 'main'}" id="pushb">${pushOn ? t('Выключить уведомления') : t('Включить уведомления')}</button>
      ${pushOn ? `<label class="row" style="margin-top:10px;gap:10px"><input type="checkbox" id="pushm" ${S.getItem('pushm') === '0' ? '' : 'checked'} style="width:22px;height:22px"><span class="grow">${t('Уведомлять о движении у двери')}</span></label>` : ''}
      ${pushOn ? `<button class="btn" id="pusht" style="margin-top:10px">${t('Проверить уведомление')}</button><div class="small muted" style="margin-top:8px">${t('После нажатия сверните приложение: через несколько секунд должно прийти уведомление.')}</div>` : ''}</div></div>
    <div class="gh">${t('Подтверждение открытия')}</div>
    <div class="card">${['ask', 'pin', 'none'].map(m => `<button class="it" data-auth="${m}" aria-pressed="${authMode() === m}" style="width:100%;text-align:left">${ic(m === 'none' ? 'eye' : 'lock')}<span class="grow">${authName(m)}${m === 'none' ? `<span class="small muted" style="display:block">${t('Любой, у кого телефон, откроет дверь')}</span>` : ''}${m === 'pin' && authMode() === 'pin' ? `<span class="small muted" style="display:block">${t('Сменить PIN')}</span>` : ''}</span>${authMode() === m ? '✓' : ''}</button>`).join('')}</div>
    <div class="gh">${t('Подключение')}</div>
    <div class="card"><div class="it" style="flex-direction:column;align-items:stretch;gap:10px">
      <div class="row"><b class="grow">${t('Токен flespi или логин')}</b><span class="small muted">${tok() ? t('Сохранён') : t('Не вписан')}</span></div>
      <input id="tok" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${tok() ? t('Новый токен, чтобы заменить') : t('Вставьте токен')}">
      <div class="row"><b class="grow">${t('Пароль брокера')}</b><span class="small muted">${S.getItem('bpass') ? t('Сохранён') : t('Без пароля')}</span></div>
      <input id="bpass" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${t('Для flespi не нужен, оставьте пустым')}">
      ${S.getItem('bpass') ? `<button class="btn" id="bpdel">${t('Убрать пароль')}</button>` : ''}
      <label class="small muted">${t('Адрес брокера (WebSocket)')}</label><input id="url" value="${esc(st.url)}" autocapitalize="off" spellcheck="false">
      <label class="small muted">${t('Тема')}</label><input id="topic" value="${esc(st.topic)}" autocapitalize="off" spellcheck="false">
      <button class="btn main" id="save">${t('Сохранить и подключиться')}</button>
      <div class="small muted">${t('Токен хранится только на этом iPhone. Для каждого телефона заведите свой токен flespi с правами только на тему домофона.')}</div>
    </div></div>
    <div class="small muted" style="text-align:center">${t('Домофон')} 2.1 · ${esc(linkText()[1])}</div>`;
}

/* ---------- нажатия ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.tab) { st.tab = d.tab; render(); $('main').scrollTop = 0; }
  else if (d.go) { st.tab = d.go; if (d.f) st.filter = d.f; render(); $('main').scrollTop = 0; }
  else if (d.f) { st.filter = d.f; render(); }
  else if (d.jday !== undefined) { st.jday = d.jday; render(); }
  else if (d.auth) authChange(d.auth);
  else if (d.door) { st.door = +d.door; S.setItem('door', d.door); render(); }
  else if (d.live) liveOpen(+d.live, false);
  else if (d.open) askOpen(+d.open);
  else if (d.clip) clipOpen(+d.clip, +d.cd);
  else if (d.lang) { LANG = d.lang; S.setItem('lang', LANG); document.documentElement.lang = LANG; render(); }
  else if (b.id === 'save') saveConn();
  else if (b.id === 'bpdel') { S.removeItem('bpass'); toast(t('Пароль убран, подключаюсь')); render(); retry = 1; connect(); }
  else if (b.id === 'pushb') togglePush();
  else if (b.id === 'pusht') { if (cmd('pushtest')) toast(t('Панель отправляет уведомление')); else toast(t('Нет связи с брокером')); }
});
document.addEventListener('change', e => { if (e.target.id === 'jcal' && e.target.value) { st.jday = e.target.value; render(); } });
function saveConn() {
  const v = $('tok').value.trim(), url = $('url').value.trim(), topic = $('topic').value.trim();
  if (!/^wss:\/\/[A-Za-z0-9.-]+(:\d+)?(\/[\w\-./]*)?$/.test(url)) return toast(t('Проверьте адрес: он начинается с wss://'));
  if (!/^[A-Za-z0-9_\-/]{1,40}$/.test(topic)) return toast(t('Тема: латинские буквы, цифры, - _ /'));
  if (v) S.setItem('tok', v);
  const bp = $('bpass').value; if (bp) S.setItem('bpass', bp); $('bpass').value = '';
  S.setItem('url', url); S.setItem('topic', topic); st.url = url; st.topic = topic;
  $('tok').value = '';
  toast(t('Сохранено, подключаюсь')); retry = 1; connect();
}
let toastT = 0;
function toast(s) { const x = $('toast'); x.textContent = s; x.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { x.hidden = true; }, 3500); }
const standalone = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;

/* ---------- уведомления (Web Push) ---------- */
function b64u(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return Uint8Array.from(atob(s), c => c.charCodeAt(0)); }
async function togglePush() {
  try {
    const reg = await navigator.serviceWorker.ready;
    if (S.getItem('push')) {
      const sub = await reg.pushManager.getSubscription();
      if (sub) { M && M.up && M.publish(T('push'), JSON.stringify({ op: 'del', endpoint: sub.endpoint }), 1); await sub.unsubscribe(); }
      S.removeItem('push'); toast(t('Уведомления выключены')); render(); return;
    }
    if (!standalone() || !('PushManager' in window)) return toast(t('Сначала добавьте приложение на экран «Домой»: кнопка «Поделиться», затем «На экран «Домой»». Уведомления работают только оттуда.'));
    if (!st.vapid || !M || !M.up) return toast(t('Ждём ключ от панели, попробуйте через минуту'));
    if (await Notification.requestPermission() !== 'granted') return toast(t('Уведомления запрещены в настройках iPhone'));
    let sub = await reg.pushManager.getSubscription();
    const key = b64u(st.vapid);
    if (sub && sub.options && sub.options.applicationServerKey && new Uint8Array(sub.options.applicationServerKey).join() !== key.join()) { await sub.unsubscribe(); sub = null; }
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
    const j = sub.toJSON();
    M.publish(T('push'), JSON.stringify({ op: 'add', endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, lang: LANG, motion: S.getItem('pushm') === '0' ? '0' : '1' }), 1);
    S.setItem('push', '1'); toast(t('Уведомления включены')); render();
  } catch (e) { toast(t('Не удалось включить уведомления: ') + e.message); }
}

/* переключатель «движение»: та же подписка с новой пометкой */
async function pushMotion(on) {
  S.setItem('pushm', on ? '1' : '0');
  try {
    const sub = await (await navigator.serviceWorker.ready).pushManager.getSubscription();
    if (!sub || !M || !M.up) { toast(t('Нет связи с брокером')); return; }
    const j = sub.toJSON();
    M.publish(T('push'), JSON.stringify({ op: 'add', endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, lang: LANG, motion: on ? '1' : '0' }), 1);
    toast(on ? t('Уведомления о движении включены') : t('Уведомления о движении выключены'));
  } catch (e) { toast(t('Не удалось: ') + e.message); }
}
document.addEventListener('change', e => { if (e.target && e.target.id === 'pushm') pushMotion(e.target.checked); });

/* ---------- живое видео, звук, разговор ---------- */
const LV = { d: 0, dec: null, ts: 0, wantKey: true, ac: null, next: 0, muted: false, talk: false, mic: null, frames: 0, keep: 0, at: 0, unlock: 0, opening: false, clock: 0 };
const cv = $('lvv'), cx = cv.getContext('2d');
function ulaw2f(b) { const o = new Float32Array(b.length); for (let i = 0; i < b.length; i++) { const x = ~b[i] & 255; let v = ((x & 15) << 3) + 132; v <<= (x & 112) >> 4; o[i] = (x & 128 ? 132 - v : v - 132) / 32768; } return o; }
function f2ulaw(v) { let s = Math.max(-1, Math.min(1, v)) * 32767 | 0; const sg = s < 0 ? 0x80 : 0; if (s < 0) s = -s; s += 132; if (s > 32635) s = 32635; let e = 7; for (let m = 0x4000; !(s & m) && e > 0; m >>= 1) e--; return ~(sg | (e << 4) | ((s >> (e + 3)) & 15)) & 255; }
function audioCtx() {
  if (!LV.ac) { try { LV.ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } }
  if (LV.ac && LV.ac.state !== 'running') LV.ac.resume();
  return LV.ac;
}
function playUlaw(ac, b, state) {
  const f = ulaw2f(b), buf = ac.createBuffer(1, f.length, 8000); buf.copyToChannel(f, 0);
  const s = ac.createBufferSource(); s.buffer = buf; s.connect(ac.destination);
  let at = Math.max(ac.currentTime + 0.08, state.next); if (at - ac.currentTime > 0.6) at = ac.currentTime + 0.08;
  s.start(at); state.next = at + buf.duration;
}
function spsCodec(b) {
  for (let j = 0; j + 7 < b.length; j++) if (b[j] === 0 && b[j + 1] === 0 && b[j + 2] === 1 && (b[j + 3] & 31) === 7) {
    const h = x => (x < 16 ? '0' : '') + x.toString(16); return 'avc1.' + h(b[j + 4]) + h(b[j + 5]) + h(b[j + 6]);
  }
  return null;
}
function newDecoder(canvas, ctx2d) {
  return new VideoDecoder({
    output: fr => { if (canvas.width !== fr.displayWidth) { canvas.width = fr.displayWidth; canvas.height = fr.displayHeight; } ctx2d.drawImage(fr, 0, 0); fr.close(); },
    error: () => { }
  });
}
function media(b) {
  if ($('lv').hidden || b.length < 3 || b[1] !== LV.d) return;
  const k = String.fromCharCode(b[0]), d = b.subarray(2);
  if (k === 'A') { if (!LV.muted && LV.ac) playUlaw(LV.ac, d, LV); return; }
  if (k !== 'I' && k !== 'P') return;
  if (!('VideoDecoder' in window)) { lvSay(t('Этот iPhone слишком старый для видео: нужна iOS 16.4 или новее.')); return; }
  if (k === 'I' && (!LV.dec || LV.dec.state === 'closed')) {
    const c = spsCodec(d); if (!c) return;
    LV.dec = newDecoder(cv, cx); LV.dec.configure({ codec: c, optimizeForLatency: true }); LV.wantKey = true;
  }
  if (!LV.dec || LV.dec.state !== 'configured') return;
  if (k === 'P' && (LV.wantKey || LV.dec.decodeQueueSize > 8)) { LV.wantKey = true; return; }
  LV.wantKey = false;
  try { LV.dec.decode(new EncodedVideoChunk({ type: k === 'I' ? 'key' : 'delta', timestamp: (LV.ts += 66666), data: d })); } catch (e) { LV.dec = null; return; }
  if (!LV.frames++) { lvSay(LV.talk ? t('Идёт разговор') : t('В эфире')); if (LV.unlock) sendUnlock(); }
}
const lvSay = s => { $('lvs').textContent = s; };
function lvButtons() {
  $('lvh').textContent = t('Дверь ') + LV.d;
  $('lvd').innerHTML = [1, 2].map(x => `<button data-ld="${x}" aria-pressed="${x === LV.d}" style="color:var(--text)">${t('Дверь ') + x}</button>`).join('');
  $('lvm').innerHTML = ic(LV.muted ? 'mute' : 'spk') + (LV.muted ? t('Звук') : t('Без звука'));
  $('lvt').innerHTML = ic('mic') + (LV.talk ? t('Закончить') : (st.ring && st.ring.door === LV.d ? t('Ответить') : t('Говорить')));
  $('lvt').className = 'tile' + (LV.talk || (st.ring && st.ring.door === LV.d) ? ' main' : '');
  $('lvo').innerHTML = ic('lock') + t('Открыть');
  $('lvx').textContent = t('Закрыть');
  $('lvp').setAttribute('aria-label', t('Сохранить кадр')); $('lvf').setAttribute('aria-label', t('Во весь экран'));
  $('lvcall').hidden = !(st.ring && st.ring.door === LV.d);
  $('lvcall').textContent = t('Звонят в дверь ') + LV.d;
}
function liveOpen(d, talk) {
  audioCtx();
  $('lv').hidden = false; history.pushState({ ov: 1 }, '');
  lvStart(d);
  if (talk) talkOn();
}
function lvStart(d) {
  if (LV.talk) talkOff(false);
  if (LV.dec) { try { LV.dec.close(); } catch (e) { } LV.dec = null; }
  LV.d = d; LV.frames = 0; LV.ts = 0; LV.wantKey = true; LV.next = 0; LV.at = Date.now();
  cx.fillStyle = '#000'; cx.fillRect(0, 0, cv.width, cv.height);
  lvSay(t('Подключение к двери ') + d + '…'); lvButtons();
  cmd('view ' + d);
  clearInterval(LV.keep); LV.keep = setInterval(() => { cmd('view ' + LV.d); }, 5000);
  clearInterval(LV.clock); LV.clock = setInterval(() => { const s = (Date.now() - LV.at) / 1000 | 0; $('lvc').textContent = pad(s / 60 | 0) + ':' + pad(s % 60); }, 1000);
  if (!M || !M.up) lvSay(t('Нет связи'));
}
function liveClose(fromBack) {
  lvFull(false);
  if ($('lv').hidden) return;
  if (LV.talk) talkOff(false);
  clearInterval(LV.keep); clearInterval(LV.clock); LV.unlock = 0;
  cmd('stop');
  if (LV.dec) { try { LV.dec.close(); } catch (e) { } LV.dec = null; }
  $('lv').hidden = true;
  if (!fromBack) history.back();
}
function viewState(j) {
  if ($('lv').hidden || j.door !== LV.d && j.door !== 0) return;
  const r = j.reason || '';
  if (r.startsWith('unlock')) return unlockDone(r);
  if (r.startsWith('talk refused')) { talkOff(true); lvSay(r.endsWith('23') ? t('Панель уже разговаривает с другим устройством') : t('Панель не включила разговор')); return; }
  if (r === 'talk idle') { talkOff(true); lvSay(t('Разговор прерван: звук с телефона не доходил')); return; }
  if (r === 'talk limit') { talkOff(true); lvSay(t('Разговор закончен по времени')); return; }
  if (j.on && j.talk) lvSay(t('Идёт разговор'));
  else if (!j.on && r && r !== 'stop') lvSay(r === 'call end' || r === 'end' ? t('Вызов закончен на панели') : t('Панель не отдала видео (') + r + ')');
}
$('lvm').onclick = () => { LV.muted = !LV.muted; lvButtons(); };
$('lvx').onclick = () => liveClose(false);
/* полный экран: настоящий там, где браузер умеет (Android), иначе кадр на весь экран без кнопок (iPhone) */
function lvFull(on) {
  const ov = $('lv');
  if (!on) { ov.classList.remove('full'); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); return; }
  ov.classList.add('full');
  if (ov.requestFullscreen) ov.requestFullscreen().catch(() => {});
}
$('lvf').onclick = () => lvFull(!$('lv').classList.contains('full'));
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) $('lv').classList.remove('full'); });
$('lvp').onclick = () => {
  const p = n => (n < 10 ? '0' : '') + n, d = new Date();
  const name = 'door' + (LV.d || '') + '-' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds()) + '.jpg';
  cv.toBlob(b => {
    if (!b) return toast(t('Кадра пока нет'));
    const file = new File([b], name, { type: 'image/jpeg' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file] }).catch(() => {}); return; }   /* iPhone: «Сохранить изображение» */
    const a = document.createElement('a'), u = URL.createObjectURL(b);
    a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 5000); toast(t('Кадр сохранён'));
  }, 'image/jpeg', 0.92);
};
$('lvo').onclick = () => askOpen(LV.d);
$('lvd').onclick = e => { const b = e.target.closest('[data-ld]'); if (b && +b.dataset.ld !== LV.d) lvStart(+b.dataset.ld); };
$('lvt').onclick = () => { if (LV.talk) { talkOff(false); lvSay(t('Разговор закончен')); } else talkOn(); };
window.addEventListener('popstate', () => { if (!$('cl').hidden) clipClose(true); else liveClose(true); });

async function talkOn() {
  let s;
  try { s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
  catch (e) { lvSay(t('Без доступа к микрофону говорить нельзя')); return; }
  const ac = audioCtx(), src = ac.createMediaStreamSource(s), node = ac.createScriptProcessor(2048, 1, 1), ratio = ac.sampleRate / 8000;
  let pos = 0, out = [];
  node.onaudioprocess = e => { const x = e.inputBuffer.getChannelData(0); for (; pos < x.length; pos += ratio) out.push(f2ulaw(x[pos | 0])); pos -= x.length; e.outputBuffer.getChannelData(0).fill(0); };
  src.connect(node); node.connect(ac.destination);
  LV.mic = { s, src, node, q: setInterval(() => {
    while (out.length >= 320) {
      const n = Math.min(out.length, 640), p = new Uint8Array(n + 1); p[0] = LV.d;
      for (let i = 0; i < n; i++) p[i + 1] = out[i];
      out = out.slice(n);
      if (M && M.up) M.publish(T('talk'), p, 0);
    }
  }, 40) };
  LV.talk = true; st.ring = null; lvButtons();
  cmd('talk ' + LV.d); lvSay(t('Включаю разговор…'));
}
function talkOff(quiet) {
  if (!LV.talk) return;
  LV.talk = false;
  if (LV.mic) { clearInterval(LV.mic.q); LV.mic.s.getTracks().forEach(x => x.stop()); try { LV.mic.node.disconnect(); LV.mic.src.disconnect(); } catch (e) { } LV.mic = null; }
  if (!quiet) cmd('talk off');
  lvButtons();
}

/* ---------- замок ---------- */
function askOpen(d) { authAsk(t('Открыть дверь ') + d + t('?'), () => doOpen(d), w => toast(t('Замок не открыт') + (w ? ': ' + w : ''))); }

/* Подтверждение открытия: 'ask' (по умолчанию) вопрос, 'pin' свой PIN (хранится только PBKDF2-хэш с солью), 'none' без подтверждения.
 * Сменить способ можно только после подтверждения текущим. */
const authMode = () => { const m = S.getItem('auth') || 'ask'; return m === 'pin' && !S.getItem('pinHash') ? 'ask' : m; };
const authName = m => m === 'pin' ? t('PIN приложения') : m === 'none' ? t('Без подтверждения') : t('Вопрос «Открыть дверь?»');
async function pinHash(salt, pin) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
  const b = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations: 100000, hash: 'SHA-256' }, k, 256);
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
function pinBox(title, btn, cb) {
  const w = document.createElement('div');
  w.className = 'pinbox';
  w.innerHTML = `<form class="card"><b>${esc(title)}</b><input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="off" placeholder="${t('От 4 до 8 цифр')}">
    <div class="small miss" hidden></div><div class="row"><button type="button" class="btn grow">${t('Отмена')}</button><button class="btn main grow">${esc(btn)}</button></div></form>`;
  document.body.appendChild(w);
  const inp = w.querySelector('input'), er = w.querySelector('.miss'), close = () => w.remove();
  w.querySelector('button[type=button]').onclick = () => { close(); cb(null); };
  w.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const v = inp.value;
    if (!/^\d{4,8}$/.test(v)) { er.textContent = t('От 4 до 8 цифр'); er.hidden = false; return; }
    cb(v, m => { if (!m) return close(); er.textContent = m; er.hidden = false; inp.value = ''; inp.focus(); });
  };
  setTimeout(() => inp.focus(), 50);
}
function authAsk(title, ok, fail) {
  const m = authMode();
  if (m === 'none') return ok();
  if (m === 'ask') return confirm(title) ? ok() : fail('');
  const wait = +(S.getItem('pinUntil') || 0) - Date.now();
  if (wait > 0) return fail(t('Много неверных PIN, подождите ') + Math.ceil(wait / 1000) + t(' с'));
  pinBox(title, t('Подтвердить'), async (v, done) => {
    if (v === null) return fail('');
    if (await pinHash(S.getItem('pinSalt'), v) === S.getItem('pinHash')) { S.setItem('pinBad', 0); done(); return ok(); }
    const bad = +(S.getItem('pinBad') || 0) + 1;
    if (bad >= 5) { S.setItem('pinBad', 0); S.setItem('pinUntil', Date.now() + 60000); done(); return fail(t('Много неверных PIN, подождите ') + 60 + t(' с')); }
    S.setItem('pinBad', bad); done(t('Неверный PIN'));
  });
}
function authChange(to) {
  const cur = authMode();
  if (to === cur && to !== 'pin') return;
  authAsk(t('Подтвердите смену способа открытия'), () => {
    if (to !== 'pin') { S.setItem('auth', to); toast(t('Способ открытия: ') + authName(to)); return render(); }
    pinBox(t('Новый PIN для открытия двери'), t('Далее'), (p1, done1) => {
      if (p1 === null) return;
      done1();
      pinBox(t('Повторите PIN'), t('Подтвердить'), async (p2, done2) => {
        if (p2 === null) return;
        done2();
        if (p1 !== p2) return toast(t('PIN не совпал, способ не изменён'));
        const salt = [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join('');
        S.setItem('pinSalt', salt); S.setItem('pinHash', await pinHash(salt, p1)); S.setItem('pinBad', 0); S.setItem('auth', 'pin');
        toast(t('Способ открытия: ') + authName('pin')); render();
      });
    });
  }, w => toast(t('Способ не изменён') + (w ? ': ' + w : '')));
}
function doOpen(d) {
  if ($('lv').hidden || LV.d !== d) { liveOpen(d, false); }
  LV.unlock = d; LV.opening = false;
  lvSay(t('Открываю дверь ') + d + '…');
  if (LV.frames) sendUnlock();
  setTimeout(() => { if (LV.unlock === d && !LV.opening) { LV.unlock = 0; lvSay(t('Панель не показала видео, замок не открыт')); } }, 20000);
}
function sendUnlock() {
  if (!LV.unlock || LV.opening) return;
  LV.opening = true;
  if (!cmd('unlock ' + LV.unlock + ' ' + Math.floor(Date.now() / 1000))) { LV.unlock = 0; LV.opening = false; lvSay(t('Нет связи')); }
}
function unlockDone(r) {
  const d = LV.unlock || LV.d; LV.unlock = 0; LV.opening = false;
  const s = r === 'unlock ok' ? (d === 2 ? t('Замок открыт') : t('Команда открытия выполнена'))
    : r === 'unlock refused: no session' ? t('Панель показывает другую дверь, замок не открыт')
    : r === 'unlock refused: old' ? t('Команда дошла поздно или время на телефоне неверное. Замок не открыт')
    : t('Панель не открыла замок (') + r + ')';
  lvSay(s); toast(s);
}

/* ---------- звонок ---------- */
function callEvent(j) {
  if (j.event === 'call') {
    st.ring = { door: j.door, ts: j.ts || Date.now() / 1000 | 0 };
    if (!$('lv').hidden) { if (LV.d !== j.door) lvStart(j.door); lvButtons(); }
    else if (document.visibilityState === 'visible') liveOpen(j.door, false);
    setTimeout(() => cmd('hist'), 4000);
  } else if (j.event === 'motion') {
    setTimeout(() => cmd('hist'), 3000);
  } else if (j.event === 'end' || j.event === 'talk') {
    if (j.event === 'end' && st.ring && st.ring.door === j.door) st.ring = null;
    if (!$('lv').hidden) lvButtons();
    setTimeout(() => cmd('hist'), 1500);
  }
}

/* ---------- видео звонка с карты памяти ---------- */
const CL = { ts: 0, door: 0, size: 0, buf: null, got: 0, t: 0, dec: null, play: null, a: { next: 0 } };
const ccv = $('clv'), ccx = ccv.getContext('2d');
function clipOpen(ts, door) {
  $('cl').hidden = false; history.pushState({ ov: 2 }, '');
  CL.ts = ts; CL.door = door; CL.size = 0; CL.buf = null; CL.got = 0;
  $('clh').textContent = t('Видео звонка с двери ') + door; $('clw').textContent = when(ts);
  $('clr').textContent = t('Повторить'); $('clx').textContent = t('Закрыть'); $('clr').disabled = true;
  $('cln').textContent = t('Ролик пишет сама панель на карту памяти. Если на карте нет ролика этого звонка, показать его нельзя.');
  ccx.fillStyle = '#000'; ccx.fillRect(0, 0, ccv.width, ccv.height);
  const img = shotOf({ ts, door });
  if (img) { const i = new Image(); i.onload = () => ccx.drawImage(i, 0, 0, ccv.width, ccv.height); i.src = img; }
  audioCtx();
  const cache = window.caches ? caches.open(SHOTS).then(c => c.match('clip/' + ts + '-' + door)) : Promise.resolve(null);
  cache.then(r => r ? r.arrayBuffer() : null).then(ab => {
    if (CL.ts !== ts || $('cl').hidden || CL.buf) return;
    if (ab) { CL.buf = new Uint8Array(ab); CL.size = CL.got = CL.buf.length; return clipPlay(); }
    if (!cmd('clip ' + ts + ' ' + door)) { $('cls').textContent = t('Нет связи с брокером.'); return; }
    $('cls').textContent = t('Запрашиваю ролик у панели…');
    clearTimeout(CL.t); CL.t = setTimeout(() => { if (!CL.buf || CL.got < CL.size) $('cls').textContent = t('Ролик не загрузился до конца. Попробуйте позже.'); }, 90000);
  });
}
function clipIn(b) {
  if ($('cl').hidden) return;
  if (b[0] === 123) {
    let j; try { j = JSON.parse(dec.decode(b)); } catch (e) { return; }
    if (j.id !== CL.ts) return;
    if (j.none) { $('cls').textContent = t('На карте памяти нет ролика этого звонка.'); clearTimeout(CL.t); return; }
    CL.size = j.size; CL.buf = new Uint8Array(j.size); CL.got = 0; return;
  }
  if (b[0] !== 67 || !CL.buf || b.length < 5) return;
  const off = ((b[1] << 24) | (b[2] << 16) | (b[3] << 8) | b[4]) >>> 0, d = b.subarray(5);
  if (off + d.length > CL.size) return;
  CL.buf.set(d, off); CL.got += d.length;
  $('cls').textContent = t('Загружаю ролик: ') + Math.min(100, CL.got * 100 / CL.size | 0) + '%';
  if (CL.got >= CL.size) {
    clearTimeout(CL.t);
    if (window.caches) caches.open(SHOTS).then(c => c.put('clip/' + CL.ts + '-' + CL.door, new Response(CL.buf.slice())));
    clipPlay();
  }
}
function avi(b) {
  const id = (k, s) => b[k] === s.charCodeAt(0) && b[k + 1] === s.charCodeAt(1) && b[k + 2] === s.charCodeAt(2) && b[k + 3] === s.charCodeAt(3);
  const le = k => (b[k] | (b[k + 1] << 8) | (b[k + 2] << 16) | (b[k + 3] << 24)) >>> 0;
  if (b.length < 64 || !id(0, 'RIFF') || !id(8, 'AVI ')) return null;
  const c = { fps: 25, frames: [], audio: [], alen: 0 };
  let movi = -1;
  for (let k = 12; k + 12 < b.length; k++) if (id(k, 'LIST') && id(k + 8, 'movi')) { movi = k + 12; break; }
  if (movi < 0) return null;
  for (let p = movi; p + 8 <= b.length;) {
    const n = le(p + 4);
    if (p + 8 + n > b.length || id(p, 'idx1')) break;
    if (id(p, 'LIST')) { p += 12; continue; }
    if (b[p + 2] === 100 && (b[p + 3] === 99 || b[p + 3] === 98) && n > 0) c.frames.push(b.subarray(p + 8, p + 8 + n));
    else if (b[p + 2] === 119 && b[p + 3] === 98) { c.audio.push(b.subarray(p + 8, p + 8 + n)); c.alen += n; }
    p += 8 + n + (n & 1);
  }
  /* заголовок заводской записи врёт о частоте кадров: верим длине звука (8000 байт в секунду) */
  if (c.alen > 8000) c.fps = Math.max(5, Math.min(60, c.frames.length / (c.alen / 8000)));
  return c.frames.length ? c : null;
}
function clipPlay() {
  const c = avi(CL.buf);
  if (!c) { $('cls').textContent = t('Не удалось прочитать ролик.'); return; }
  if (!('VideoDecoder' in window)) { $('cls').textContent = t('Этот iPhone слишком старый для видео: нужна iOS 16.4 или новее.'); return; }
  const codec = c.frames.map(spsCodec).find(x => x);
  if (!codec) { $('cls').textContent = t('Не удалось прочитать ролик.'); return; }
  $('cls').textContent = t('Ролик') + ' ' + (c.frames.length / c.fps).toFixed(0) + ' ' + t('с');
  $('clr').disabled = false;
  $('clr').onclick = () => run();
  const run = () => {
    clipStop();
    const ac = audioCtx();
    const dec = CL.dec = newDecoder(ccv, ccx); dec.configure({ codec });
    let i = 0, key = false;
    const t0 = performance.now() + 150;
    if (ac && c.alen) {
      const all = new Uint8Array(c.alen); let k = 0; c.audio.forEach(a => { all.set(a, k); k += a.length; });
      const f = ulaw2f(all), buf = ac.createBuffer(1, f.length, 8000); buf.copyToChannel(f, 0);
      const s = CL.src = ac.createBufferSource(); s.buffer = buf; s.connect(ac.destination); s.start(ac.currentTime + 0.15);
    }
    const tick = () => {
      if (CL.dec !== dec) return;
      const due = Math.floor((performance.now() - t0) / 1000 * c.fps);
      while (i <= due && i < c.frames.length) {
        const f = c.frames[i++], isKey = /* IDR или SPS */ hasNal(f, 5) || hasNal(f, 7);
        if (!key && !isKey) continue;
        key = true;
        try { dec.decode(new EncodedVideoChunk({ type: isKey ? 'key' : 'delta', timestamp: i * 1e6 / c.fps | 0, data: f })); } catch (e) { key = false; }
      }
      if (i < c.frames.length) CL.play = requestAnimationFrame(tick); else $('cls').textContent = t('Ролик закончился');
    };
    CL.play = requestAnimationFrame(tick);
  };
  run();
}
function hasNal(b, type) { for (let j = 0; j + 3 < b.length && j < 200; j++) if (b[j] === 0 && b[j + 1] === 0 && b[j + 2] === 1 && (b[j + 3] & 31) === type) return true; return false; }
function clipStop() {
  cancelAnimationFrame(CL.play);
  if (CL.dec) { try { CL.dec.close(); } catch (e) { } CL.dec = null; }
  if (CL.src) { try { CL.src.stop(); } catch (e) { } CL.src = null; }
}
function clipClose(fromBack) { if ($('cl').hidden) return; clipStop(); clearTimeout(CL.t); $('cl').hidden = true; if (!fromBack) history.back(); }
$('clx').onclick = () => clipClose(false);

/* ---------- запуск ---------- */
document.documentElement.lang = LANG;
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => { });
  navigator.serviceWorker.addEventListener('message', e => { const d = e.data && e.data.open; if (d) openFromPush(d.t, d.door, d.ts); });
}
function openFromPush(kind, door, ts) {
  if (kind === 'call') { st.ring = { door, ts }; liveOpen(door, false); }
  else { st.tab = 'log'; st.filter = kind === 'motion' ? 'motion' : 'missed'; render(); }
}
render();
connect();
{
  const q = new URLSearchParams(location.search);
  if (q.get('call')) setTimeout(() => openFromPush('call', +q.get('call'), +q.get('ts')), 300);
  else if (q.get('missed')) openFromPush('missed', +q.get('missed'), +q.get('ts'));
  else if (q.get('motion')) openFromPush('motion', +q.get('motion'), +q.get('ts'));
  if (q.toString()) history.replaceState(null, '', location.pathname);
}
