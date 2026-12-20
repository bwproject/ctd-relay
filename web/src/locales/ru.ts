/**
 * ProjectBW Russian locale overlay for CTD Relay.
 *
 * Keep all user-facing Russian strings in this file. The upstream UI remains English;
 * this small runtime layer translates visible text and common accessibility attributes.
 * When upstream changes, update this dictionary rather than editing individual screens.
 */
const RU: Readonly<Record<string, string>> = {
  // Navigation and shared shell
  Dashboard: 'Обзор',
  Chat: 'Чат',
  Reports: 'Отчёты',
  Destinations: 'Направления трансляции',
  Accounts: 'Аккаунты',
  Assets: 'Медиафайлы',
  Settings: 'Настройки',
  Profiles: 'Профили',
  Profile: 'Профиль',
  'Sign in': 'Вход',
  Setup: 'Первоначальная настройка',
  'Close menu': 'Закрыть меню',
  'Open menu': 'Открыть меню',
  'Log out': 'Выйти',
  Offline: 'Не в сети',
  Starting: 'Запуск',
  Stopping: 'Остановка',
  Connecting: 'Подключение',
  'Connecting…': 'Подключение…',
  'Reconnecting…': 'Повторное подключение…',
  'Loading…': 'Загрузка…',
  'Loading profiles…': 'Загрузка профилей…',
  'Try again': 'Повторить',
  Retry: 'Повторить',
  'Nothing here yet': 'Здесь пока ничего нет',
  'Admins only': 'Только для администраторов',
  'Back to dashboard': 'Вернуться к обзору',
  'Ask an administrator if you need access to this page.': 'Обратитесь к администратору, если вам нужен доступ к этой странице.',
  'Can\'t reach CTD Relay': 'Не удаётся подключиться к CTD Relay',
  'Administrator': 'Администратор',
  'Operator': 'Оператор',
  'Profile & security': 'Профиль и безопасность',
  'Main': 'Главная навигация',

  // Authentication and first-run setup
  'Enter your username and password.': 'Введите имя пользователя и пароль.',
  'Enter the 6-digit code from your authenticator app.': 'Введите 6-значный код из приложения-аутентификатора.',
  'Two-factor authentication is on for this account.': 'Для этой учётной записи включена двухфакторная аутентификация.',
  Username: 'Имя пользователя',
  Password: 'Пароль',
  'Authentication code': 'Код подтверждения',
  'Open your authenticator app and enter the current 6-digit code.': 'Откройте приложение-аутентификатор и введите текущий 6-значный код.',
  'Verify and sign in': 'Подтвердить и войти',
  'Use a different account': 'Использовать другую учётную запись',
  'Enter the setup code from the container logs.': 'Введите код настройки из журнала контейнера.',
  'Choose a username.': 'Выберите имя пользователя.',
  'Passwords don\'t match.': 'Пароли не совпадают.',
  'Create the admin account': 'Создание учётной записи администратора',
  'First-run setup': 'Первоначальная настройка',
  'Setup code': 'Код настройки',
  'Admin username': 'Имя администратора',
  'Confirm password': 'Повторите пароль',
  'Create admin account': 'Создать учётную запись администратора',
  'Go to sign in': 'Перейти ко входу',
  'A new code is printed each time the app restarts.': 'При каждом перезапуске приложения выводится новый код.',
  'Find the line': 'Найдите строку',
  'Use at least': 'Используйте не менее',

  // Accounts
  'Add account': 'Добавить аккаунт',
  'Couldn\'t load accounts': 'Не удалось загрузить аккаунты',
  'Loading accounts…': 'Загрузка аккаунтов…',
  'No accounts connected': 'Нет подключённых аккаунтов',
  'Connect the accounts you stream to. The app then gets stream keys, keeps the title in sync, reads chat and presses Go Live where a platform has no API.': 'Подключите аккаунты платформ, на которых вы ведёте трансляции. Приложение получит ключи потоков, синхронизирует названия, прочитает чат и запустит эфир там, где у платформы нет API.',
  'This profile\'s platform logins, used for stream keys, titles, chat and going live. They connect through the': 'Учётные записи платформ этого профиля используются для ключей потоков, названий, чата и запуска эфира. Подключение настраивается через',
  'Settings → Developer apps': 'Настройки → Приложения разработчика',
  'Couldn\'t load the platform list:': 'Не удалось загрузить список платформ:',
  'connected.': 'подключён.',
  'is connected and working.': 'подключён и работает.',
  'deleted.': 'удалён.',

  // Destinations
  'Add destination': 'Добавить направление',
  'Couldn\'t load destinations': 'Не удалось загрузить направления',
  'Loading destinations…': 'Загрузка направлений…',
  'No destinations yet': 'Направлений пока нет',
  'A destination sends one OBS feed (landscape or vertical) to one platform. Add Twitch, YouTube, Kick or any other platform you stream to.': 'Направление отправляет один поток OBS (горизонтальный или вертикальный) на одну платформу. Добавьте Twitch, YouTube, Kick или любую другую платформу, на которой ведёте эфир.',
  'Each destination sends one OBS feed of this profile to one platform. Turn them on or off at any time.': 'Каждое направление отправляет поток OBS этого профиля на одну платформу. Вы можете включать и отключать направления в любое время.',
  'Choose where this destination streams to.': 'Выберите платформу, на которую будет отправляться трансляция.',
  'Nothing is bound to this feed.': 'К этому потоку пока ничего не подключено.',
  Experimental: 'Экспериментально',
  Off: 'Выключено',
  'Landscape feed': 'Горизонтальный поток',
  'Vertical feed': 'Вертикальный поток',

  // Assets
  'Files the OBS show set-ups use, such as colour LUTs.': 'Файлы для оформления трансляций в OBS, например цветовые LUT-профили.',
  'Upload a file, name it and choose which profile it is for.': 'Загрузите файл, укажите его имя и выберите профиль, для которого он предназначен.',
  'Only admins can upload or delete files.': 'Только администраторы могут загружать и удалять файлы.',
  'Couldn\'t load the assets': 'Не удалось загрузить медиафайлы',
  'Loading assets…': 'Загрузка медиафайлов…',
  Library: 'Библиотека',
  'Storage used': 'Использовано хранилища',
  'No assets yet': 'Медиафайлов пока нет',
  'Drop a .cube or .png file above to add one.': 'Перетащите выше файл .cube или .png, чтобы добавить его.',
  'An admin can upload files here.': 'Администратор может загрузить файлы сюда.',
  'Every profile': 'Все профили',
  'Not used yet': 'Пока не используется',
  Upload: 'Загрузка файлов',
  'Choose files': 'Выбрать файлы',
  Name: 'Имя',
  Type: 'Тип',
  'In use': 'Используется',
  'Delete it?': 'Удалить?',
  Delete: 'Удалить',

  // Chat and profiles
  'Read-only chat from every platform of this profile, newest at the bottom.': 'Чат со всех платформ этого профиля в режиме просмотра. Новые сообщения отображаются внизу.',
  'Filter by platform': 'Фильтр по платформе',
  All: 'Все',
  'No messages from the selected platforms yet.': 'На выбранных платформах пока нет сообщений.',
  'No chat messages yet. Chat appears here while you are live on platforms with chat support.': 'Сообщений пока нет. Здесь появится чат, когда вы начнёте трансляцию на платформах с поддержкой чата.',
  'New profile': 'Создать профиль',
  'Independent streaming set-ups, e.g. your personal channel and a club night. Each has its own accounts, destinations, title, OBS stream keys, test mode and chat, and several can be live at the same time.': 'Независимые конфигурации трансляций — например, личный канал и клубный эфир. У каждого профиля свои аккаунты, направления вещания, название, ключи OBS, тестовый режим и чат. Несколько профилей могут вести эфир одновременно.',
  'Couldn\'t load the profiles': 'Не удалось загрузить профили',

  // Profile and alerts
  'Your account, stream alerts and sign-in security.': 'Учётная запись, уведомления о трансляциях и безопасность входа.',
  Allowed: 'Разрешены',
  'Not allowed yet': 'Пока не разрешены',
  Blocked: 'Заблокированы',
  'Needs HTTPS': 'Требуется HTTPS',
  'Not available here': 'Недоступны',
  'Not supported': 'Не поддерживаются',
  Alerts: 'Уведомления',
  'On': 'Включены',
  'On ': 'Включены ',
  'Alert me': 'Уведомлять меня',
  'Read alerts aloud': 'Озвучивать уведомления',
  'Browser notifications: ': 'Уведомления браузера: ',
  'Off ': 'Выключены ',

  // Settings
  General: 'Общие',
  'OBS setup': 'Настройка OBS',
  'Developer apps': 'Приложения разработчика',
  Users: 'Пользователи',
  'Chat overlay': 'Оверлей чата',
  Transcoding: 'Транскодирование',
  'Audit log': 'Журнал аудита',
  Advanced: 'Дополнительно',
  About: 'О программе',
  'Server, security, OBS and API configuration. OBS setup, the chat overlay and Spotify are per profile; the rest is shared.': 'Настройки сервера, безопасности, OBS и API. Настройка OBS, оверлей чата и Spotify задаются отдельно для каждого профиля; остальные параметры общие.',
  'Streaming profiles': 'Профили трансляций',
  'Couldn\'t load settings': 'Не удалось загрузить настройки',
  'Loading settings…': 'Загрузка настроек…',
  'Addresses and timing. Changes apply right away.': 'Адреса и интервалы времени. Изменения применяются сразу.',
  'Public base URL': 'Публичный базовый URL',
  'Ingest host': 'Хост приёма потока',
  'Disconnect grace (seconds)': 'Задержка перед завершением (секунды)',
  'Save': 'Сохранить',
  'Discard changes': 'Отменить изменения',
  'Settings saved.': 'Настройки сохранены.',
  'Stream to this server': 'Трансляция на этот сервер',
  'Copy these into OBS. Each feed has its own key; treat the keys like passwords.': 'Скопируйте эти данные в OBS. У каждого потока свой ключ; храните ключи как пароли.',
  Server: 'Сервер',
  'Stream key': 'Ключ потока',
  'Recommended encoder settings': 'Рекомендуемые настройки кодировщика',
  Setting: 'Параметр',
  'Main output (landscape)': 'Основной выход (горизонтальный)',
  'Vertical (Aitum Vertical)': 'Вертикальный (Aitum Vertical)',
};

const ATTRIBUTES = ['aria-label', 'title', 'placeholder', 'alt'] as const;
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA', 'INPUT', 'SELECT', 'OPTION']);

function translateValue(value: string): string {
  const trimmed = value.trim();
  const translated = RU[trimmed];
  if (!translated) return value;
  const start = value.indexOf(trimmed);
  return value.slice(0, start) + translated + value.slice(start + trimmed.length);
}

function translateTextNode(node: Text): void {
  const parent = node.parentElement;
  if (!parent || SKIP_TAGS.has(parent.tagName) || parent.isContentEditable) return;
  const next = translateValue(node.data);
  if (next !== node.data) node.data = next;
}

function translateElement(element: Element): void {
  for (const attr of ATTRIBUTES) {
    const value = element.getAttribute(attr);
    if (value === null) continue;
    const translated = translateValue(value);
    if (translated !== value) element.setAttribute(attr, translated);
  }
  if (element instanceof HTMLTitleElement) {
    const translated = translateValue(element.textContent ?? '');
    if (translated !== element.textContent) element.textContent = translated;
  }
}

function scan(root: Node): void {
  if (root.nodeType === Node.TEXT_NODE) {
    translateTextNode(root as Text);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
  if (root instanceof Element) translateElement(root);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let current: Node | null;
  while ((current = walker.nextNode())) translateTextNode(current as Text);
  if (root instanceof Element) {
    for (const element of root.querySelectorAll('*')) translateElement(element);
  }
}

/** Install once before React mounts. MutationObserver covers lazy pages and live updates. */
export function installRussianLocale(): void {
  if (document.documentElement.dataset.projectbwLocaleInstalled === 'true') return;
  document.documentElement.dataset.projectbwLocaleInstalled = 'true';
  document.documentElement.lang = 'ru';
  scan(document.documentElement);
  const observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === 'characterData') translateTextNode(record.target as Text);
      else {
        for (const node of record.addedNodes) scan(node);
        if (record.target instanceof Element) translateElement(record.target);
      }
    }
  });
  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: [...ATTRIBUTES],
  });
}
