// =====================================================
// ЗАДАНИЕ 1: ОТСЛЕЖИВАНИЕ АКТИВНОСТИ ПОЛЬЗОВАТЕЛЯ
// =====================================================

const idleBanner = document.getElementById('idleBanner');
const idleYes = document.getElementById('idleYes');
const clickCounter = document.getElementById('clickCounter');

let clickCount = 0;
let idleTimer = null;
const IDLE_TIME = 15000; // 15 секунд

function resetIdleTimer() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    idleBanner.classList.add('show');
    logEvent('idle', '15 сек без действий');
  }, IDLE_TIME);
}

function onUserActivity() {
  idleBanner.classList.remove('show');
  resetIdleTimer();
}

document.addEventListener('click', (e) => {
  clickCount++;
  clickCounter.textContent = `Кликов: ${clickCount}`;
  logEvent('click', e.target.id || e.target.tagName);
  onUserActivity();
});

document.addEventListener('mousemove', onUserActivity);

idleYes.addEventListener('click', () => {
  idleBanner.classList.remove('show');
  resetIdleTimer();
});

resetIdleTimer();


// =====================================================
// ЗАДАНИЕ 2: БУРГЕР-МЕНЮ
// =====================================================

const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  nav.classList.toggle('open');
});


// =====================================================
// ЗАДАНИЕ 3: ТЕМА ПО ВРЕМЕНИ СУТОК
// =====================================================

function applyThemeByTime() {
  const hour = new Date().getHours();
  if (hour >= 21 || hour < 7) {
    document.body.classList.add('night');
  } else {
    document.body.classList.remove('night');
  }
}
applyThemeByTime();
setInterval(applyThemeByTime, 60000);


// =====================================================
// ЗАДАНИЕ 4: КНОПКА «МНЕ НРАВИТСЯ»
// =====================================================

const likeBtn = document.getElementById('likeBtn');
const likeMsg = document.getElementById('likeMsg');

let likeClicks = 0;
let likeResetTimer = null;

likeBtn.addEventListener('click', () => {
  likeClicks++;
  clearTimeout(likeResetTimer);

  if (likeClicks >= 3) {
    likeMsg.classList.add('show');
  }

  likeResetTimer = setTimeout(() => {
    likeClicks = 0;
    likeMsg.classList.remove('show');
  }, 5000);
});


// =====================================================
// ЗАДАНИЕ 5: ЖУРНАЛ СОБЫТИЙ (ТАБЛИЦА)
// =====================================================

const logBody = document.getElementById('logBody');
const MAX_ROWS = 50;

function logEvent(eventType, info = '') {
  const now = new Date();
  const time = now.toLocaleTimeString('ru-RU');

  const row = document.createElement('tr');

  const tdTime = document.createElement('td');
  tdTime.textContent = time;

  const tdEvent = document.createElement('td');
  tdEvent.textContent = eventType;

  const tdInfo = document.createElement('td');
  tdInfo.textContent = info;

  row.appendChild(tdTime);
  row.appendChild(tdEvent);
  row.appendChild(tdInfo);

  logBody.prepend(row);

  while (logBody.rows.length > MAX_ROWS) {
    logBody.deleteRow(-1);
  }
}
