// =====================================================
// ЗАДАНИЕ 1: ОТСЛЕЖИВАНИЕ АКТИВНОСТИ ПОЛЬЗОВАТЕЛЯ
// =====================================================

const idleBanner = document.getElementById('idleBanner');
const idleYes = document.getElementById('idleYes');
const clickCounter = document.getElementById('clickCounter');

let clickCount = 0;
let idleTimer = null;
const IDLE_TIME = 15000; // 15 секунд

// Сброс таймера бездействия
function resetIdleTimer() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    idleBanner.classList.add('show');
    logEvent('idle', '15 сек без действий');
  }, IDLE_TIME);
}

// Любое движение или клик — сбрасываем таймер и скрываем баннер
function onUserActivity() {
  idleBanner.classList.remove('show');
  resetIdleTimer();
}

// Счётчик кликов + логирование
document.addEventListener('click', (e) => {
  clickCount++;
  clickCounter.textContent = `Кликов: ${clickCount}`;
  logEvent('click', e.target.id || e.target.tagName);
  onUserActivity();
});

document.addEventListener('mousemove', onUserActivity);

// Кнопка «Да» на баннере
idleYes.addEventListener('click', () => {
  idleBanner.classList.remove('show');
  resetIdleTimer();
});

// Запуск таймера при загрузке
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
  // С 21:00 до 7:00 — тёмная тема
  if (hour >= 21 || hour < 7) {
    document.body.classList.add('night');
  } else {
    document.body.classList.remove('night');
  }
}
applyThemeByTime();

// Проверяем каждую минуту (если вдруг полночь наступит)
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

  // Через 5 секунд без нажатий — сброс
  likeResetTimer = setTimeout(() => {
    likeClicks = 0;
    likeMsg.classList.remove('show');
  }, 5000);
});


// =====================================================
// ЗАДАНИЕ 5: ЖУРНАЛ СОБЫТИЙ (ТАБЛИЦА)
// =====================================================

const logBody = document.getElementById('logBody');
const MAX_ROWS = 50; // ограничиваем, чтобы DOM не пух

function logEvent(eventType, info = '') {
  // Формат времени ЧЧ:ММ:СС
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

  // Добавляем в начало таблицы (свежие сверху)
  logBody.prepend(row);

  // Ограничиваем количество строк
  while (logBody.rows.length > MAX_ROWS) {
    logBody.deleteRow(-1);
  }
}
