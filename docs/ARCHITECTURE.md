# Architecture

## Стек

React, React DOM, TypeScript strict, Vite, CSS, Web App Manifest, Service Worker. Нативные Web API: IndexedDB, OPFS, File API, MediaRecorder, Clipboard API. По умолчанию без UI-kit, роутера и глобального менеджера состояния. Парсер Markdown и ZIP-библиотека допустимы при обосновании безопасности, размера и надёжности. Capacitor — будущий адаптер для нативных сборок, не обязательная зависимость первого PWA-релиза.

## Целевая структура (не существующий код)

```text
src/
  app/                    # bootstrap, navigation, lifecycle
  components/             # минимальные общие компоненты
  features/
    editor/
    memories/
    attachments/
    share-target/
    voice-recorder/
    backup/
    settings/
  core/
    domain/               # models, invariants
    storage/              # IndexedDB repositories, transactions
    filesystem/           # OPFS / fallback adapters
    day-lifecycle/        # clock, rollover, sealing
    platform/             # capability detection, share, files
  hooks/
  styles/
  main.tsx
public/
  manifest.webmanifest
  icons/
```

## Границы

UI → application services → domain + ports → platform/storage adapters. Никаких прямых DB-операций в компонентах. Доменные тесты не требуют браузера.

Предлагаемые интерфейсы: `Clock`, `DayRepository`, `AttachmentStore`, `IncomingShareRepository`, `BackupService`, `PlatformCapabilities`. Реализация должна отличать транзакционные метаданные и запись бинарных данных, не маскируя отсутствие общей транзакции между IDB и OPFS.

## Навигация и состояние

Сегодня / Воспоминания / Настройки; минимальная навигация с поддержкой системной кнопки Back. Локальное UI-состояние React; источник истины для данных — репозиторий. Одновременные вкладки: optimistic revision checks и согласование через BroadcastChannel там, где доступно; конфликт не должен молча перезаписывать текст.

## Service Worker

- Версионированный app shell, офлайн после первой успешной загрузки/установки; HTTPS (localhost для разработки).
- Не кэшировать личные пользовательские данные как сетевые ответы. Обработчик share POST работает локально и направляет в UI только после надёжной записи очереди.
- Новую версию активировать безопасно: не перезагружать приложение с несохранённым текстом или незавершённой загрузкой.
- Миграции IDB совместимы с закрытием старых вкладок; обрабатывать blocked/versionchange.

## Производительность

Не загружать весь архив и все вложения при старте. Показывать редактор сразу после чтения сегодняшней записи; тяжёлые функции загружать по необходимости. Файлы обрабатывать потоково или порциями, не переводить большие видео в base64. Не выполнять длительные операции в UI-потоке, если они блокируют ввод.
