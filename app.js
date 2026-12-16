
'use strict';

// Справочник подразделений составлен по списку, предоставленному пользователем.
const DEPARTMENTS = [
  { group: 'Амбулаторно-поликлиническая служба', items: [
    'Поликлиника №1 (ул. Коммунистическая, 91)',
    'Поликлиника №2 (ул. Халтурина, 103)',
    'Поликлиника №3 (ул. Патриотическая, 59)',
    'Поликлиника №4 (ул. Железнодорожная, 32а)',
    'Поликлиника №5 (ул. Артема, 121)',
    'Поликлиника №6 (ул. Проспект Ленина, 30г)',
    'Школа для пациентов с сахарным диабетом (ул. Патриотическая, 59)',
    'Центр здоровья (ул. Проспект Ленина, 30г)',
    'Центр амбулаторной онкологической помощи (ул. Коммунистическая, 91)',
    'Детское поликлиническое отделение №1 (ул. Патриотическая, 59)',
    'Детское поликлиническое отделение №2 (ул. Артема, 121)',
    'Детское поликлиническое отделение №3 (ул. Салавата Юлаева, 4)',
    'Травмпункт (кабинет неотложной травматологии и ортопедии) (ул. Коммунистическая, 24)',
    'Женская консультация № 1 (ул. Проспект Ленина, 30г)',
    'Женская консультация № 2 (ул. Железнодорожная, 32)'
  ]},
  { group: 'Врачебные амбулатории', items: [
    'Врачебная амбулатория в селе Большой Куганак',
    'Врачебная амбулатория в селе Наумовка',
    'Врачебная амбулатория в селе Рощинский',
    'Врачебная амбулатория в селе Тюрюшля',
    'Врачебная амбулатория в селе Октябрьское',
    'Врачебная амбулатория в селе Верхние Услы',
    'Врачебная амбулатория в селе Талачево',
    'Врачебная амбулатория в селе Первомайское'
  ]},
  { group: 'Фельдшерско-акушерские пункты', items: [
    'Абдрахмановский фельдшерско-акушерский пункт',
    'Аксаковский фельдшерско-акушерский пункт',
    'Айгулевский фельдшерско-акушерский пункт',
    'Алгинский фельдшерско-акушерский пункт',
    'Аючевский фельдшерско-акушерский пункт',
    'Байракский фельдшерско-акушерский пункт',
    'Бельский фельдшерско-акушерский пункт',
    'Бегеняшский фельдшерско-акушерский пункт',
    'Боголюбовский фельдшерско-акушерский пункт',
    'Бугуруслановский фельдшерско-акушерский пункт',
    'Буриказгановский фельдшерско-акушерский пункт',
    'Васильевский фельдшерско-акушерский пункт',
    'Веселовский фельдшерско-акушерский пункт',
    'Дергачевский фельдшерско-акушерский пункт',
    'Ишпарсовский фельдшерско-акушерский пункт',
    'Забельский фельдшерско-акушерский пункт',
    'Золотоношский фельдшерско-акушерский пункт',
    'Фельдшерско-акушерский пункт село Заливное',
    'Кантюковский фельдшерско-акушерский пункт',
    'Кармаскалинский фельдшерско-акушерский пункт',
    'Константиноградовский фельдшерско-акушерский пункт',
    'Косяковский фельдшерско-акушерский пункт',
    'Красноармейский фельдшерско-акушерский пункт',
    'Кузьминовский фельдшерско-акушерский пункт',
    'Кучербаевский фельдшерско-акушерский пункт',
    'Максимовский фельдшерско-акушерский пункт',
    'Мариинский фельдшерско-акушерский пункт',
    'Матвеевский фельдшерско-акушерский пункт',
    'Мурдашевский фельдшерско-акушерский пункт',
    'Николаевский фельдшерско-акушерский пункт',
    'Нижне-Услинский фельдшерско-акушерский пункт',
    'Ново-Барятинский фельдшерско-акушерский пункт',
    'Ново-Васильевский фельдшерско-акушерский пункт',
    'Ново-Красноярский фельдшерско-акушерский пункт',
    'Новофедоровский фельдшерско-акушерский пункт',
    'Отрадовский фельдшерско-акушерский пункт',
    'Подлесненский фельдшерско-акушерский пункт',
    'Помряскинский фельдшерско-акушерский пункт',
    'Преображеновский фельдшерско-акушерский пункт',
    'Рязановский фельдшерско-акушерский пункт',
    'Садовский фельдшерско-акушерский пункт',
    'Северо-Покровский фельдшерско-акушерский пункт',
    'Талалаевский фельдшерско-акушерский пункт',
    'Услыбашевский фельдшерско-акушерский пункт',
    'Фельдшерско-акушерский пункт д. Чувашский Куганак',
    'Чуртановский фельдшерско-акушерский пункт',
    'Южно-Покровский фельдшерско-акушерский пункт',
    'Юрак-Тауский фельдшерско-акушерский пункт',
    'Шихановский фельдшерско-акушерский пункт'
  ]},
  { group: 'Здравпункт', items: [
    'Здравпункт ГБПОУ «Стерлитамакский межотраслевой колледж»'
  ]},
  { group: 'Стационар — ул. Коммунистическая, 97', items: [
    'Приемное отделение №1', 'Хирургическое отделение №1',
    'Хирургическое отделение №2', 'Ожоговое отделение',
    'Отделение сосудистой хирургии', 'Нейрохирургическое отделение',
    'Гинекологическое отделение',
    'Оториноларингологическое отделение',
    'Хирургическое челюстно-лицевое отделение',
    'Урологическое отделение',
    'Детское хирургическое отделение', 'Нефрологическое отделение',
    'Отделение абдоминальной онкологии',
    'Терапевтическое отделение №1', 'Неврологическое отделение',
    'Отделение медицинской реабилитации',
    'Отделение анестезиологии - реанимации №1',
    'Операционный блок №1', 'Трансфузиологический кабинет №1',
    'Региональный травматологический центр',
    'Травматологическое отделение', 'Региональный сосудистый центр',
    'Кардиологическое отделение №1',
    'Неврологическое отделение для больных с острыми нарушениями мозгового кровообращения',
    'Кардиологическое отделение №2',
    'Отделение реанимации и интенсивной терапии регионального сосудистого центра',
    'Отделение рентгенохирургических методов диагностики и лечения (с рентгеноперационной)'
  ]},
  { group: 'Стационар — ул. Голикова, 28а', items: [
    'Отделение паллиативной медицинской помощи',
    'Психотерапевтическое отделение',
    'Гериатрическое отделение'
  ]},
  { group: 'Стационар — ул. Патриотическая, 59', items: [
    'Приемное отделение № 2', 'Колопроктологическое отделение',
    'Операционный блок №2', 'Терапевтическое отделение №2',
    'Пульмонологическое отделение',
    'Отделение анестезиологии - реанимации №3',
    'Гинекологическое отделение',
    'Травматолого-ортопедическое отделение',
    'Кардиологическое отделение №3',
    'Эндокринологическое отделение',
    'Офтальмологическое отделение',
    'Централизованный сестринский пост единой наркотической службы'
  ]},
  { group: 'Перинатальный центр — ул. Коммунистическая, 93', items: [
    'Акушерское обсервационное отделение',
    'Акушерское физиологическое отделение',
    'Акушерское отделение патологии беременности',
    'Родовое отделение с операционными',
    'Отделение новорожденных',
    'Отделение патологии новорожденных и недоношенных детей',
    'Отделение реанимации и интенсивной терапии для новорожденных',
    'Отделение анестезиологии - реанимации №2'
  ]},
  { group: 'Вспомогательные подразделения', items: [
    'Патолого-анатомическое отделение', 'Аптека',
    'Отделение лучевой диагностики', 'Рентгеновское отделение',
    'Отделение ультразвуковой диагностики',
    'Клинико-диагностическая лаборатория',
    'Микробиологическая лаборатория',
    'Отделение функциональной диагностики',
    'Эндоскопическое отделение',
    'Физиотерапевтическое отделение',
    'Отдел внутреннего контроля качества и безопасности медицинской деятельности',
    'Кабинет экспертизы временной нетрудоспособности',
    'Организационно-методический отдел',
    'Эпидемиологический отдел',
    'Отдел платных услуг'
  ]}
];

const DB_NAME = 'gkb1_it_requests';
const DB_VERSION = 1;
const STORE_NAME = 'requests';

const STATUSES = [
  'Новая',
  'В работе',
  'Ожидает ответа',
  'Завершена',
  'Отклонена'
];

let db;
let requests = [];
let adminMode = false;
let toastTimer;

const $ = (id) => document.getElementById(id);

// Открытие локальной базы данных IndexedDB
function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error(
        'Браузер не поддерживает IndexedDB. Откройте сайт в актуальной версии браузера.'
      ));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const database = request.result;

      if (!database.objectStoreNames.contains(STORE_NAME)) {
        const store = database.createObjectStore(STORE_NAME, {
          keyPath: 'id'
        });

        store.createIndex('createdAt', 'createdAt', {
          unique: false
        });

        store.createIndex('status', 'status', {
          unique: false
        });
      }
    };

    request.onsuccess = () => resolve(request.result);

    request.onerror = () => reject(
      request.error || new Error('Не удалось открыть локальную базу данных.')
    );
  });
}

// Работа с таблицей заявок
function storeRequest(mode, action) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, mode);
    const store = transaction.objectStore(STORE_NAME);

    let result;

    try {
      result = action(store);
    } catch (error) {
      reject(error);
      return;
    }

    transaction.oncomplete = () => {
      resolve(result && 'result' in result ? result.result : result);
    };

    transaction.onerror = () => {
      reject(transaction.error || new Error('Ошибка при работе с базой данных.'));
    };

    transaction.onabort = () => {
      reject(transaction.error || new Error('Операция отменена.'));
    };
  });
}

async function getAllRequests() {
  return storeRequest('readonly', (store) => store.getAll());
}

async function addRequest(record) {
  return storeRequest('readwrite', (store) => store.add(record));
}

async function updateRequest(record) {
  return storeRequest('readwrite', (store) => store.put(record));
}

async function deleteRequest(id) {
  return storeRequest('readwrite', (store) => store.delete(id));
}

// Заполнение списка групп подразделений
function populateGroups() {
  const select = $('departmentGroup');

  DEPARTMENTS.forEach((entry, index) => {
    const option = document.createElement('option');

    option.value = String(index);
    option.textContent = `${entry.group} (${entry.items.length})`;

    select.append(option);
  });
}

// Заполнение списка конкретных подразделений
function populateDepartments(groupIndex) {
  const select = $('department');

  select.replaceChildren();

  const placeholder = document.createElement('option');

  placeholder.value = '';
  placeholder.textContent = groupIndex === ''
    ? 'Сначала выберите группу'
    : 'Выберите подразделение';

  select.append(placeholder);
  select.disabled = groupIndex === '';

  if (groupIndex === '') return;

  const entry = DEPARTMENTS[Number(groupIndex)];

  if (!entry) return;

  entry.items.forEach((name) => {
    const option = document.createElement('option');

    option.value = name;
    option.textContent = name;

    select.append(option);
  });
}

// Защита текста от HTML-вставок
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

// Создание уникального номера заявки
function makeId() {
  if (window.crypto && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  return `REQ-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

// Форматирование даты
function formatDate(iso) {
  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) {
    return 'Дата не указана';
  }

  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
}

// CSS-класс для статуса
function statusClass(status) {
  return ({
    'Новая': 'status-new',
    'В работе': 'status-work',
    'Ожидает ответа': 'status-wait',
    'Завершена': 'status-done',
    'Отклонена': 'status-rejected'
  })[status] || 'status-new';
}

// Уведомления
function showToast(message) {
  const toast = $('toast');

  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

// Получение заявок с учетом поиска и фильтра
function getVisibleRequests() {
  const query = $('searchInput').value
    .trim()
    .toLocaleLowerCase('ru-RU');

  const status = $('statusFilter').value;

  return [...requests]
    .filter((item) => status === 'all' || item.status === status)
    .filter((item) => {
      if (!query) return true;

      const haystack = [
        item.id,
        item.employeeName,
        item.phone,
        item.group,
        item.department,
        item.location,
        item.category,
        item.priority,
        item.description,
        item.status
      ].join(' ').toLocaleLowerCase('ru-RU');

      return haystack.includes(query);
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

// Статистика заявок
function renderStats() {
  $('statTotal').textContent = requests.length;

  $('statNew').textContent = requests.filter(
    (item) => item.status === 'Новая'
  ).length;

  $('statProgress').textContent = requests.filter(
    (item) => item.status === 'В работе'
  ).length;

  $('statDone').textContent = requests.filter(
    (item) => item.status === 'Завершена'
  ).length;
}

// Отображение заявок на странице
function renderRequests() {
  const visible = getVisibleRequests();
  const container = $('requestsList');

  $('requestsCount').textContent =
    `${visible.length} ${pluralize(visible.length, 'запись', 'записи', 'записей')}`;

  $('listFootnote').textContent =
    visible.length === requests.length
      ? 'Показаны все обращения'
      : `Показано ${visible.length} из ${requests.length}`;

  if (!visible.length) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">▤</div>
        <strong>${requests.length ? 'Ничего не найдено' : 'Заявок пока нет'}</strong>
        <p>
          ${requests.length
            ? 'Измените поисковый запрос или фильтр.'
            : 'Создайте первую заявку с помощью формы.'}
        </p>
      </div>
    `;

    return;
  }

  container.innerHTML = visible.map((item) => {
    const priorityClass =
      item.priority === 'Высокий'
        ? 'priority-high'
        : item.priority === 'Низкий'
          ? 'priority-low'
          : '';

    const adminControls = adminMode
      ? `
        <div class="request-admin">
          <label for="status-${escapeHtml(item.id)}">Статус:</label>

          <select
            id="status-${escapeHtml(item.id)}"
            data-status-id="${escapeHtml(item.id)}"
          >
            ${STATUSES.map((status) => `
              <option ${status === item.status ? 'selected' : ''}>
                ${status}
              </option>
            `).join('')}
          </select>

          <button
            class="delete-button"
            type="button"
            data-delete-id="${escapeHtml(item.id)}"
            aria-label="Удалить заявку"
          >
            Удалить
          </button>
        </div>
      `
      : '';

    return `
      <article class="request-card">

        <div class="request-top">
          <div>
            <div class="request-id">
              ЗАЯВКА · ${escapeHtml(String(item.id).slice(0, 8).toUpperCase())}
              <span>· ${escapeHtml(formatDate(item.createdAt))}</span>
            </div>

            <div class="request-title">
              ${escapeHtml(item.category)} — ${escapeHtml(item.department)}
            </div>
          </div>

          <span class="status-pill ${statusClass(item.status)}">
            ${escapeHtml(item.status)}
          </span>
        </div>

        <div class="request-meta">
          <span>👤 ${escapeHtml(item.employeeName)}</span>

          ${item.phone
            ? `<span>☎ ${escapeHtml(item.phone)}</span>`
            : ''}

          ${item.location
            ? `<span>⌖ ${escapeHtml(item.location)}</span>`
            : ''}

          <span class="${priorityClass}">
            Приоритет: ${escapeHtml(item.priority)}
          </span>
        </div>

        <p class="request-description">
          ${escapeHtml(item.description)}
        </p>

        ${adminControls}

      </article>
    `;
  }).join('');
}

// Склонение слов
function pluralize(number, one, few, many) {
  const n = Math.abs(number) % 100;
  const last = n % 10;

  if (n > 10 && n < 20) return many;
  if (last > 1 && last < 5) return few;
  if (last === 1) return one;

  return many;
}

// Обновление данных страницы
async function refresh() {
  requests = await getAllRequests();

  renderStats();
  renderRequests();
}

// Создание новой заявки
async function handleSubmit(event) {
  event.preventDefault();

  const groupIndex = $('departmentGroup').value;

  const group = groupIndex === ''
    ? ''
    : DEPARTMENTS[Number(groupIndex)]?.group || '';

  const record = {
    id: makeId(),

    createdAt: new Date().toISOString(),

    employeeName: $('employeeName').value.trim(),

    phone: $('phone').value.trim(),

    group,

    department: $('department').value,

    location: $('location').value.trim(),

    category: $('category').value,

    priority: $('priority').value,

    description: $('description').value.trim(),

    status: 'Новая'
  };

  if (
    !record.employeeName ||
    !record.group ||
    !record.department ||
    !record.category ||
    !record.description
  ) {
    showToast('Заполните все обязательные поля.');
    return;
  }

  try {
    await addRequest(record);

    $('requestForm').reset();

    populateDepartments('');

    $('priority').value = 'Обычный';

    await refresh();

    showToast('Заявка успешно сохранена.');

  } catch (error) {
    console.error(error);

    showToast(
      'Не удалось сохранить заявку. Проверьте доступность локальной базы.'
    );
  }
}

// Переключение режима администратора
function setAdminMode(enabled) {
  adminMode = enabled;

  $('adminToggle').setAttribute(
    'aria-pressed',
    String(enabled)
  );

  $('adminToggleText').textContent = enabled
    ? 'Выйти из режима администратора'
    : 'Режим администратора';

  $('adminTools').hidden = !enabled;

  renderRequests();

  if (enabled) {
    showToast('Включён демонстрационный режим администратора.');
  }
}

// Обработка изменения статуса и удаления заявки
async function handleListAction(event) {
  const statusSelect = event.target.closest('[data-status-id]');
  const deleteButton = event.target.closest('[data-delete-id]');

  if (statusSelect && adminMode) {
    const item = requests.find(
      (entry) => entry.id === statusSelect.dataset.statusId
    );

    if (!item || !STATUSES.includes(statusSelect.value)) return;

    item.status = statusSelect.value;
    item.updatedAt = new Date().toISOString();

    try {
      await updateRequest(item);
      await refresh();

      showToast('Статус заявки обновлён.');

    } catch (error) {
      console.error(error);

      showToast('Не удалось обновить статус.');
    }
  }

  if (deleteButton && adminMode) {
    const id = deleteButton.dataset.deleteId;

    const confirmed = window.confirm(
      'Удалить эту заявку из локальной базы?'
    );

    if (!confirmed) return;

    try {
      await deleteRequest(id);
      await refresh();

      showToast('Заявка удалена.');

    } catch (error) {
      console.error(error);

      showToast('Не удалось удалить заявку.');
    }
  }
}

// Скачивание файла
function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], {
    type: mimeType
  });

  const url = URL.createObjectURL(blob);

  const anchor = document.createElement('a');

  anchor.href = url;
  anchor.download = filename;

  document.body.append(anchor);

  anchor.click();

  anchor.remove();

  URL.revokeObjectURL(url);
}

// Экспорт заявок в CSV
function exportCsv() {
  const headers = [
    'Номер',
    'Дата создания',
    'ФИО сотрудника',
    'Телефон',
    'Группа подразделений',
    'Подразделение',
    'Кабинет / место',
    'Тип проблемы',
    'Приоритет',
    'Описание',
    'Статус'
  ];

  const fields = [
    'id',
    'createdAt',
    'employeeName',
    'phone',
    'group',
    'department',
    'location',
    'category',
    'priority',
    'description',
    'status'
  ];

  const quote = (value) =>
    `"${String(value ?? '').replace(/"/g, '""')}"`;

  const csv = '\uFEFF' + [
    headers,
    ...requests.map((item) =>
      fields.map((field) => item[field] ?? '')
    )
  ]
    .map((row) => row.map(quote).join(';'))
    .join('\r\n');

  downloadFile(
    'zayavki-gkb1.csv',
    csv,
    'text/csv;charset=utf-8'
  );

  showToast('Файл CSV подготовлен.');
}

// Создание резервной копии JSON
function backupJson() {
  const backup = {
    application: 'Служба IT — ГКБ № 1',
    exportedAt: new Date().toISOString(),
    version: 1,
    requests
  };

  downloadFile(
    'backup-zayavki-gkb1.json',
    JSON.stringify(backup, null, 2),
    'application/json;charset=utf-8'
  );

  showToast('Резервная копия подготовлена.');
}

// Подключение событий
function bindEvents() {

  // Выбор группы подразделений
  $('departmentGroup').addEventListener('change', (event) => {
    populateDepartments(event.target.value);
  });

  // Отправка формы
  $('requestForm').addEventListener(
    'submit',
    handleSubmit
  );

  // Поиск
  $('searchInput').addEventListener(
    'input',
    renderRequests
  );

  // Фильтрация по статусу
  $('statusFilter').addEventListener(
    'change',
    renderRequests
  );

  // Сброс фильтров
  $('clearFilters').addEventListener('click', () => {
    $('searchInput').value = '';
    $('statusFilter').value = 'all';

    renderRequests();
  });

  // Режим администратора
  $('adminToggle').addEventListener('click', () => {
    setAdminMode(!adminMode);
  });

  // Изменение статуса и удаление заявок
  $('requestsList').addEventListener(
    'change',
    handleListAction
  );

  $('requestsList').addEventListener(
    'click',
    handleListAction
  );

  // Экспорт CSV
  $('exportCsv').addEventListener(
    'click',
    exportCsv
  );

  // Резервное копирование
  $('backupJson').addEventListener(
    'click',
    backupJson
  );
}

// Запуск приложения
async function init() {
  populateGroups();

  populateDepartments('');

  bindEvents();

  try {
    db = await openDatabase();

    await refresh();

  } catch (error) {
    console.error(error);

    showToast(
      error.message || 'Ошибка запуска базы данных.'
    );

    $('requestsList').innerHTML = `
      <div class="empty-state">
        <strong>Не удалось открыть локальную базу</strong>
        <p>
          Откройте сайт в современном браузере
          и проверьте настройки хранения данных.
        </p>
      </div>
    `;
  }
}

// Инициализация после загрузки страницы
document.addEventListener('DOMContentLoaded', init);