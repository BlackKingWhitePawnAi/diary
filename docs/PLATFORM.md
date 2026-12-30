# Platform integration

## Возможности и ограничения

PWA устанавливается на поддерживаемые Android/iOS браузеры, работает офлайн после первичной загрузки. Web Share Target — входящий share в совместимых Android браузерах (проверить Chrome/установку на реальном устройстве). Web Share API — исходящая отправка, не замена Share Target. На iOS нельзя считать входящий share в чистой PWA реализованным; требуется проверка актуальных возможностей и, при отсутствии, нативная Share Extension. Никакая PWA не гарантирует запуск фоновой задачи ровно в полночь.

## Android PWA

Manifest: `share_target` с `action: /share-target`, `method: POST`, `enctype: multipart/form-data`, параметрами title/text/url и files. Настроить MIME accept для целевых типов, проверить произвольные файлы и множественный выбор. Обработчик Service Worker извлекает formData, сохраняет очередь и отвечает 303 redirect в редактор. Не отправлять body на сервер; если обработчик недоступен, серверный fallback обязан не сохранять/логировать тело запроса и возвращать безопасную ошибку. Проверить офлайн, холодный старт, повторную отправку, большой файл и переход через полночь.

Принимать именно переданное содержимое (text, URL, файлы), а не автоматически читать весь буфер устройства. Ссылки сохранять без сетевых запросов к их содержимому по умолчанию.

## iOS и будущая нативная оболочка

- Одна React-кодовая база. Capacitor после проверки требований и зависимости.
- iOS Share Extension на Swift: принять NSItemProvider, скопировать доступные данные в App Group контейнер, записать durable inbox manifest с уникальным ID, завершить extension после записи. Основное приложение при запуске импортирует очередь идемпотентно. Не рассчитывать на принудительное открытие приложения из extension.
- Android native: ACTION_SEND/ACTION_SEND_MULTIPLE, обработка MIME и content URI, временных разрешений. Скопировать данные до потери URI-доступа.
- Платформенный адаптер может хранить файлы в sandbox и экспортировать через пользовательский системный picker. Полный доступ к ФС не требуется и не гарантируется.

## Файлы, буфер и медиа

- File input multiple и picker; камера через capture hint или доступный системный API. Разрешения только по действию пользователя.
- Paste event и Clipboard API по явному действию; учитывать secure context, user gesture и ограничения браузеров. Не читать буфер фоном.
- MediaRecorder с `isTypeSupported` и реальным MIME; не присваивать всем записям .m4a, если кодек другой. Стоп/отмена/ошибка/блокировка экрана обрабатываются явно. Освобождать MediaStream tracks.
- OPFS и persistent storage через capability detection, fallback без молчаливой деградации надёжности. File System Access picker доступен не везде; экспорт через системное меню или загрузку файла.
- Автофокус на мобильных ОС не гарантирует автопоказ клавиатуры. Всегда доступен явный тап по редактору.

## Источники для проверки перед реализацией

- https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/share_target
- https://developer.mozilla.org/en-US/docs/Web/API/StorageManager/persist
- https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system
- https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder
- https://developer.apple.com/library/archive/documentation/General/Conceptual/ExtensibilityPG/Share.html
- https://developer.android.com/training/sharing/receive
- https://capacitorjs.com/docs

Поддержку проверять на фактических версиях браузеров/ОС. Эти ссылки — справочные, не результаты тестирования проекта.

## Storage platform contract (ADR-018)

- PWA backend — IDB + OPFS/IDB Blob. Отдельная папка — только backup destination. Secure stable origin, feature detection, persist()/persisted()/estimate().
- Android Chrome: #22 проверяет showDirectoryPicker, сохранение handle, queryPermission/requestPermission, повторный запуск, отзыв прав, ошибки, запись после возвращения в приложение. Поддержку конкретной версии и installed PWA подтвердить; разрешение по user gesture. Не обещать постоянный grant или фоновую запись.
- iOS Safari/Home Screen: ручной ZIP/download/share с явным действием как baseline; не обещать запись в системную папку без подтверждённого API. Передача файла не доказывает физическое сохранение.
- Нативный этап: Android SAF и iOS document picker / app sandbox через платформенные адаптеры; приватный sandbox может удаляться при uninstall. Миграция из PWA через проверенный export/import. Автозапуск ровно в полночь и независимое хранение внутри того же origin не гарантируются.
- Реальные устройства: #22 — текст/backup probe, #23 — media probe, #7 — готовое текстовое приложение; эмуляция не заменяет их.
