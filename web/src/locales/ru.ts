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

  // Dashboard and reports
  'Nothing goes out publicly.': 'Ничего не транслируется публично.',
  'Test mode': 'Тестовый режим',
  Resolution: 'Разрешение',
  'Frame rate': 'Частота кадров',
  Keyframes: 'Ключевые кадры',
  Video: 'Видео',
  Audio: 'Аудио',
  Bitrate: 'Битрейт',
  Since: 'С',
  'Unsaved changes': 'Несохранённые изменения',
  'Saved. It will be used when the stream starts.': 'Сохранено. Настройка будет применена при запуске трансляции.',
  Skipped: 'Пропущено',
  Updated: 'Обновлено',
  Failed: 'Ошибка',
  'Every stream Relay recorded: viewers, chat, uptime, and who watched and chatted the most.': 'Все трансляции, записанные Relay: зрители, чат, время работы и самые активные участники.',
  'Per platform': 'По платформам',
  'Streams in this period, newest first': 'Трансляции за период, сначала новые',
  Started: 'Начало',
  Title: 'Название',
  Platforms: 'Платформы',
  Duration: 'Длительность',
  Peak: 'Пик зрителей',
  'Viewer-min': 'Зритель-мин.',
  'Streams this viewer attended': 'Трансляции с участием этого зрителя',
  Stream: 'Трансляция',
  Messages: 'Сообщения',
  Joins: 'Подключения',
  'First message': 'Первое сообщение',
  'Last message': 'Последнее сообщение',
  'Watch time': 'Время просмотра',
  'not reported': 'нет данных',
  'CTD Relay keeps counts and times only, never what was written.': 'CTD Relay сохраняет только количество и время событий, но не содержание сообщений.',
  '← All reports': '← Все отчёты',
  'The report tables were made by a newer CTD Relay. Update the app to record reports again.': 'Таблицы отчётов созданы более новой версией CTD Relay. Обновите приложение, чтобы снова записывать отчёты.',
  'None of the platforms on this server use accounts.': 'Ни одна из платформ на этом сервере не использует учётные записи.',
  'Choose the platform. You\'ll connect the account right after this step.': 'Выберите платформу. Сразу после этого шага вы подключите аккаунт.',
  'The server sent an invalid link. Try again.': 'Сервер отправил недействительную ссылку. Попробуйте ещё раз.',
  'The code expired before it was used.': 'Срок действия кода истёк до его использования.',
  'Copy code': 'Копировать код',
  'This account needs attention. Reconnect it on the Accounts page.': 'Требуется проверить эту учётную запись. Подключите её заново на странице «Аккаунты».',
  'No platforms are available on this server.': 'На этом сервере нет доступных платформ.',
  'Open Transcoding settings': 'Открыть настройки транскодирования',
  'CPU:': 'Процессор:',
  'Host OBS uses in the RTMP server URL. Set it to this server\'s address bar.': 'Адрес, который OBS использует в URL RTMP-сервера. Укажите адрес этого сервера.',
  'Add a user': 'Добавить пользователя',
  'Admins manage everything. Operators can go live, change the title, toggle destinations and read chat.': 'Администраторы управляют всеми настройками. Операторы могут запускать эфир, менять название, включать направления и читать чат.',
  'Two-factor authentication turned off for': 'Двухфакторная аутентификация отключена для',
  '2FA on': '2FA включена',
  '2FA off': '2FA выключена',
  'Turn off 2FA?': 'Отключить 2FA?',
  'Delete user?': 'Удалить пользователя?',
  'At least': 'Не менее',
  'Share it with the person securely.': 'Передайте пароль пользователю безопасным способом.',
  'Password changed. Your other sessions were signed out.': 'Пароль изменён. Остальные сеансы завершены.',
  'No tokens yet': 'Токенов пока нет',
  'Create one per app, so you can revoke each on its own.': 'Создавайте отдельный токен для каждого приложения, чтобы отзывать их независимо.',
  'Never used': 'Не использовался',
  'Every profile: the app can read and pick any profile itself (e.g. the CTD OBS plugin’s profile picker).': 'Все профили: приложение сможет просматривать и самостоятельно выбирать любой профиль (например, в переключателе профилей плагина CTD для OBS).',
  'Recommended for overlays and docks: the app only ever sees this profile.': 'Рекомендуется для оверлеев и док-панелей: приложение будет видеть только этот профиль.',
  'This token only sees this profile': 'Этот токен имеет доступ только к данному профилю',
  'The start of the token, to recognise it': 'Начало токена для его распознавания',
  'Apps lose access': 'Приложения потеряют доступ',
  'Combined chat from every platform of this profile as a transparent OBS browser source.': 'Общий чат со всех платформ этого профиля в виде прозрачного источника браузера OBS.',
  'Anyone with this link can read your chat, so keep it private. Rotate it if it leaks.': 'Любой, у кого есть эта ссылка, сможет читать ваш чат. Не передавайте её посторонним. Если ссылка утекла, создайте новую.',
  'Empty or 0 keeps messages on screen.': 'Пустое значение или 0 оставляет сообщения на экране.',
  'Add it to OBS': 'Добавить в OBS',
  'Allow transcoding on this server': 'Разрешить транскодирование на этом сервере',
  'Transcoding is allowed. Turn it on per destination.': 'Транскодирование разрешено. Включайте его отдельно для каждого направления.',
  'Transcoding is off. Every destination gets the original feed.': 'Транскодирование выключено. Все направления получают исходный поток.',
  'Encoders on this server': 'Кодировщики на этом сервере',
  'Works': 'Работает',
  'Not available': 'Недоступно',
  'Not checked yet': 'Ещё не проверено',
  'Check again': 'Проверить ещё раз',
  'Encoders checked again.': 'Кодировщики проверены повторно.',
  'Instagram chat reader': 'Чтение чата Instagram',
  'Operator override': 'Переопределение оператора',
  'Built-in': 'Встроенный',
  'Click again to revert': 'Нажмите ещё раз, чтобы отменить',
  'Overview and quick start': 'Обзор и быстрый старт',
  'Installing on TrueNAS': 'Установка на TrueNAS',
  'Platform notes and developer apps': 'Информация о платформах и приложениях разработчика',
  'Security, HTTPS and port forwarding': 'Безопасность, HTTPS и перенаправление портов',
  'How it works': 'Как это работает',
  'Self-hosted multistreaming: one OBS, every platform.': 'Самостоятельный мультистриминг: один OBS — все платформы.',
  'What this app serves to browsers right now.': 'Что приложение сейчас предоставляет браузерам.',
  'Port forwarding': 'Перенаправление портов',
  'Fingerprint copied.': 'Отпечаток скопирован.',
  'Copy failed. Select the text and copy it manually.': 'Не удалось скопировать. Выделите текст и скопируйте вручную.',
  'Your own domain or reverse proxy': 'Собственный домен или обратный прокси',
  'Spotify Client ID saved.': 'Client ID Spotify сохранён.',
  'Spotify Client ID removed.': 'Client ID Spotify удалён.',
  'Spotify connected': 'Spotify подключён',
  'Spotify disconnected.': 'Spotify отключён.',
  'Now playing': 'Сейчас играет',
  'Nothing is playing on Spotify.': 'В Spotify сейчас ничего не воспроизводится.',
  'Reading Spotify…': 'Получение данных Spotify…',
  'Playing': 'Воспроизведение',
  'Paused': 'Пауза',
  'Song request settings saved.': 'Настройки музыкальных запросов сохранены.',
  'Song requests': 'Музыкальные запросы',
  'Take song requests (!sr)': 'Принимать музыкальные запросы (!sr)',
  'Who can request': 'Кто может отправлять запросы',
  'Cooldown per viewer (seconds)': 'Задержка для зрителя (секунды)',
  'Longest song (minutes)': 'Максимальная длительность песни (минуты)',
  'Allow explicit songs': 'Разрешить песни с ненормативным содержанием',
  'Moderators only': 'Только модераторы',
  'Subscribers / members, VIPs and moderators': 'Подписчики, участники, VIP и модераторы',
  'Show': 'Показывать',
  'Redirect URI': 'URI перенаправления',
  'Client ID': 'Client ID',
  'Spotify developer app': 'Приложение разработчика Spotify',
  'Shared by every profile. Changing it signs every profile out of Spotify.': 'Общий параметр для всех профилей. При его изменении Spotify отключится во всех профилях.',
  'Open the Spotify sign-in link': 'Открыть ссылку входа в Spotify',
  'Disconnect Spotify?': 'Отключить Spotify?',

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
