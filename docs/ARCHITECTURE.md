# Architecture

## Стек

React, React DOM, TypeScript strict, Vite, CSS, Web App Manifest, Service Worker. Нативные Web API: IndexedDB, OPFS, File API, MediaRecorder, Clipboard API. По умолчанию без UI-kit, роутера и глобального менеджера состояния. Парсер Markdown и ZIP-библиотека допустимы при обосновании безопасности, размера и надёжности. Capacitor — будущий адаптер для нативных сборок, не обязательная зависимость первого PWA-релиза.

## Целевая структура (частично создана)

FSD для приложения/UI, отдельное headless core. Нормативная дизайн-спецификация — [design.md](design.md).

```text
src/
  app/                     # bootstrap, providers, theme, navigation, composition
  pages/                   # today, memories, settings
  widgets/                 # day-header, day-timeline, capture-toolbar
  features/                # editor, attachments, share-target, voice-recorder, backup, settings
  entities/                # day, moment, attachment (model/ui, без дублирования core)
  shared/
    ui/                    # reusable primitives, CSS Modules
    styles/                # исходный CSS foundation / generated CSS после #16
    theme/                 # план: typed token contract, recipes, theme adapter (#16)
    lib/
    api/                   # adapters при необходимости
  core/                    # headless technical kernel (не FSD UI layer)
    domain/
    storage/
    filesystem/
    day-lifecycle/
    platform/
    diagnostics/           # planned: typed local journal, trace, validation
  main.tsx
public/
  manifest.webmanifest
  icons/
docs/
  design.md
  ui/                      # catalog + component contracts; no Storybook
```

Фундамент слоёв создан через README-контракты и реальные CSS-файлы в shared/styles и app/styles. React bootstrap, slices и core implementation ещё предстоят. #16 выбирает специализированную библиотеку тем, единственный типизированный источник токенов и способ генерации CSS/TS; CSS Modules — исходный подход до ADR. Зависимость библиотеки изолировать через публичный shared/theme contract, app подключает provider. Не создавать пустые slices. app → pages → widgets → features → entities → shared; публичные index.ts, no same-layer cross-slice imports (документированное исключение entity @x). Core не импортирует UI; shared/ui не импортирует core. Model/app используют публичные core ports/services, concrete adapters подключаются в composition root. #10 → #16 → #11 → #12 обеспечивают фундамент до экранов; #13 определяет модель моментов до #2.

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

## Диагностика и идентификация сборки

[DIAGNOSTICS.md](DIAGNOSTICS.md) и [RELEASE.md](RELEASE.md) задают контракт #18–#21. Headless diagnostics, явные trace и ports, composition root в app, отдельное bounded storage, FSD Settings; SW использует общий безопасный контракт. Domain не зависит от Logger. Версия из package.json; SHA фактического checkout, SW identity отдельно.

## Производительность

Не загружать весь архив и все вложения при старте. Показывать редактор сразу после чтения сегодняшней записи; тяжёлые функции загружать по необходимости. Файлы обрабатывать потоково или порциями, не переводить большие видео в base64. Не выполнять длительные операции в UI-потоке, если они блокируют ввод.

## Принятое local-first хранение (ADR-004/018)

Нормативный контракт — [STORAGE.md](STORAGE.md). Канонический Day/Moment + metadata/revision/queues в IndexedDB, оригинальные вложения в OPFS с IDB Blob fallback; Cache API только для app shell. Backup — отдельный версионированный snapshot вне origin (Markdown + metadata + manifest + оригиналы), не второй live source. Нативная реализация позже через headless ports; Capacitor не нужен для MVP.

```text
FSD UI → application services → domain + storage ports
                                    ↓ composition root
                     IndexedDB (canonical) + OPFS / IDB Blob
                                    ↓ consistent snapshot
                          BackupService → BackupDestination
                              ZIP / directory / future native
```

core/storage — transactional adapters и recovery; core/filesystem — binary adapters и backup destinations; core/platform — capability/permissions; core/day-lifecycle — seal/rollover; core/domain — инварианты и ports без browser globals. Чистые domain contracts и grouping определить в #13, persistence реализовать в #2, без пустых заглушек. Settings читает состояние через services. #22 (текст/backup) и #23 (медиа) обязательны до соответствующей реализации; capability tests не подменять архитектурной схемой.
