# Документация CTD Relay

Навигация по руководствам проекта. Термин «дополнительные потоки» в интерфейсе также называется гостевыми потоками (guest feeds).

## Запуск и настройка

| Руководство | Описание |
|---|---|
| [INSTALL-TRUENAS.md](INSTALL-TRUENAS.md) | Установка и обновление на TrueNAS, резервные копии и откат |
| [OBS-SETUP.md](OBS-SETUP.md) | Передача горизонтального и вертикального потоков из OBS |
| [PLATFORMS.md](PLATFORMS.md) | Настройка Twitch, YouTube, Kick, Facebook, X, Instagram, TikTok и RTMP |
| [SECURITY.md](SECURITY.md) | Порты, ключи, учётные записи, хранение данных и безопасность |

## Возможности

| Возможность | Руководство | Описание |
|---|---|---|
| Дополнительные потоки | [GUEST-FEEDS.md](GUEST-FEEDS.md) | Подключение удалённого гостя, второй камеры или другого компьютера |
| Маршрутизация | [GUEST-FEEDS.md](GUEST-FEEDS.md#routing-sending-an-extra-feed-on) | Отправка дополнительного потока на RTMP-сервер или в профиль |
| Ссылка просмотра | [PULL-LINK.md](PULL-LINK.md) | Просмотр потока во втором OBS или VLC |
| SRT | [SRT.md](SRT.md) | Приём и просмотр потоков по SRT |
| SRTLA | [SRTLA.md](SRTLA.md) | Объединение мобильных подключений BELABOX и Moblin |
| Предпросмотр | [PREVIEW.md](PREVIEW.md) | Миниатюры и просмотр видео в веб-интерфейсе |
| Отчёты | [REPORTS.md](REPORTS.md) | Зрители, чат, рейтинги и экспорт Excel |
| Перекодирование | [TRANSCODING.md](TRANSCODING.md) | Перекодирование для отдельных площадок |
| Spotify | [SPOTIFY.md](SPOTIFY.md) | Текущая музыка и запросы песен из чата |

## Для разработчиков и других приложений CTD

| Руководство | Описание |
|---|---|
| [API-QUICKSTART.md](API-QUICKSTART.md) | Быстрое подключение другого приложения к Relay |
| [API.md](API.md) | Полная документация внешнего API |
| [LIVE-MOBILE-INTEGRATION.md](LIVE-MOBILE-INTEGRATION.md) | Подключение CTD Live Mobile |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Архитектура сервера |
| [CONTRACTS.md](CONTRACTS.md) | Контракты модулей и соглашения о хранении данных |
| [DEVELOPMENT.md](DEVELOPMENT.md) | Сборка, тестирование и выпуск релизов |

> Часть подробных технических руководств пока доступна на английском языке. Перевод остальных документов будет добавляться в эту ветку отдельными файлами, не изменяя оригинальную ветку `main`.
