* { box-sizing: border-box; }

body {
  font-family: Arial, sans-serif;
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 20px 40px;
  line-height: 1.6;
  color: #222;
  background: #fff;
  transition: background .3s, color .3s;
}

/* ===== ЗАДАНИЕ 3: ТЁМНАЯ ТЕМА ===== */
body.night {
  background: #1a1a2e;
  color: #e6e6e6;
}
body.night .header,
body.night .nav,
body.night .footer { background: #16213e; }
body.night a { color: #8ab4f8; }
body.night .log-table th,
body.night .log-table td { border-color: #333; }
body.night .card { background: #16213e; }
body.night .catalog-list li { background: #16213e; }

/* ===== ШАПКА ===== */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  border-bottom: 2px solid #ff6b35;
}

.header h1 { margin: 0; font-size: 28px; color: #ff6b35; }

/* ===== БУРГЕР ===== */
.burger {
  display: none;
  font-size: 28px;
  background: none;
  border: none;
  cursor: pointer;
  color: inherit;
  padding: 8px 12px;
}

/* ===== МЕНЮ ===== */
.nav ul {
  display: flex;
  gap: 25px;
  list-style: none;
  margin: 15px 0;
  padding: 0;
}
.nav a {
  text-decoration: none;
  color: #ff6b35;
  font-weight: 600;
}
.nav a:hover { text-decoration: underline; }

/* ===== КОНТЕНТ ===== */
.content section { margin-bottom: 30px; }
h2 { color: #ff6b35; margin-top: 30px; }

.catalog-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  list-style: none;
  padding: 0;
}
.catalog-list li {
  background: #fff3ec;
  padding: 8px 16px;
  border-radius: 6px;
}

/* ===== КАРТОЧКИ ТОВАРОВ ===== */
.cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}
.cards h2 { grid-column: 1 / -1; }

.card {
  background: #fff3ec;
  border-radius: 12px;
  padding: 20px;
  transition: transform .2s, box-shadow .2s;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(255,107,53,.25);
}

.card-visual {
  height: 180px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  color: #fff;
  font-size: 18px;
  margin-bottom: 15px;
}
.card-1 { background: linear-gradient(135deg, #ff6b35, #f7931e); }
.card-2 { background: linear-gradient(135deg, #0077ff, #00c6ff); }
.card-3 { background: linear-gradient(135deg, #8e44ad, #c39bd3); }
.card-4 { background: linear-gradient(135deg, #16a085, #1abc9c); }

.card h3 { margin: 0 0 8px; }
.card p { margin: 0 0 12px; font-size: 14px; }
.price { font-weight: bold; color: #ff6b35; font-size: 18px; }

/* ===== КНОПКА ===== */
.btn {
  display: inline-block;
  margin-top: 20px;
  padding: 12px 24px;
  background: #ff6b35;
  color: #fff;
  text-decoration: none;
  border-radius: 6px;
  transition: background .2s;
}
.btn:hover { background: #e55a2a; }

/* ===== ЗАДАНИЕ 4: ЛАЙК ===== */
.like-section { margin: 30px 0; }
.like-btn {
  font-size: 18px;
  padding: 12px 24px;
  background: #ff4081;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: transform .1s;
}
.like-btn:active { transform: scale(.95); }
.like-msg {
  display: none;
  margin-top: 10px;
  font-weight: bold;
  color: #ff4081;
  font-size: 18px;
}
.like-msg.show { display: block; }

/* ===== ЗАДАНИЕ 5: ТАБЛИЦА ===== */
.log-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}
.log-table th,
.log-table td {
  border: 1px solid #ccc;
  padding: 8px 12px;
  text-align: left;
}
.log-table th { background: #fff3ec; }
body.night .log-table th { background: #16213e; }

/* ===== ЗАДАНИЕ 1: БАННЕР IDLE ===== */
.idle-banner {
  display: none;
  position: fixed;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  background: #fff;
  color: #222;
  border: 2px solid #ff6b35;
  border-radius: 12px;
  padding: 30px 40px;
  text-align: center;
  box-shadow: 0 10px 40px rgba(0,0,0,.3);
  z-index: 1000;
}
.idle-banner.show { display: block; }
.idle-banner p { font-size: 20px; margin: 0 0 15px; }
.idle-banner button {
  padding: 10px 30px;
  background: #ff6b35;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
}

/* ===== ЗАДАНИЕ 1: СЧЁТЧИК ===== */
.click-counter {
  position: fixed;
  bottom: 20px; right: 20px;
  background: #ff6b35;
  color: #fff;
  padding: 10px 18px;
  border-radius: 20px;
  font-weight: bold;
  z-index: 999;
}

/* ===== ФУТЕР ===== */
.footer {
  text-align: center;
  padding: 20px 0;
  margin-top: 40px;
  border-top: 1px solid #ccc;
  color: #666;
}

/* ===================================================== */
/* ===== ЗАДАНИЕ 2: АДАПТИВНОСТЬ ПО БРЕЙКПОИНТАМ ===== */
/* ===================================================== */

/* Планшет: 768–1023px */
@media (max-width: 1023px) {
  .burger { display: block; }
  .nav ul {
    display: none;
    flex-direction: column;
    gap: 10px;
  }
  .nav.open ul { display: flex; }
  .cards { grid-template-columns: 1fr; }
}

/* Мобильный: <768px */
@media (max-width: 767px) {
  body {
    padding: 0 12px 30px;
    font-size: 18px;
  }
  .header h1 { font-size: 22px; }
  .content section { margin-bottom: 20px; }
  .catalog-list { flex-direction: column; }
  .catalog-list li { width: 100%; text-align: center; }
  .like-btn { width: 100%; font-size: 20px; }
  .click-counter { bottom: 10px; right: 10px; font-size: 14px; padding: 6px 14px; }
  .log-table { font-size: 12px; }
  .log-table th, .log-table td { padding: 5px 6px; }
  .card-visual { height: 140px; font-size: 16px; }
}

/* Десктоп ≥1024px — базовые стили выше */
