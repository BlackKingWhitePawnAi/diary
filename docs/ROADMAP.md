# Roadmap — единственная очередь исполнения

Статус: проектирование; все перечисленные исполняемые issues открыты на момент ревизии 30.12.2026. Целевые версии не означают публикацию. Правило [AGENTS.md §2](../AGENTS.md): строго сверху вниз, следующий issue только после merged PR в main, обязательных pre/post-merge проверок и закрытия предыдущего с evidence. GitHub — источник фактического статуса. Не сортировать по номеру. EPIC #9/#17 — трекеры вне очереди.

## 0.1.0 — Надёжное текстовое ядро

| Порядок | Issue | Единственный результат |
|---|---|---|
| 1 | #1 | React/TS/Vite, lockfile, локальный quality gate |
| 2 | #8 | CI/E2E, обязательные checks |
| 3 | #18 | Release identity, version/changelog tooling |
| 4 | #19 | Typed diagnostics foundation |
| 5 | #10 | Подключённый CSS/FSD foundation, без второго theme provider |
| 6 | #16 | Выбор библиотеки, единый typed token/theme/typography contract |
| 7 | #11 | Enforcement стилей, FSD и docs в CI |
| 8 | #12 | Shared UI primitives и каталог |
| 9 | #22 | Текстовый и backup capability spike на устройствах, без production adapters |
| 10 | #13 | Headless Day/Moment contract и чистая логика группировки |
| 11 | #2 | Transactional IDB adapter для готовой модели, revision/seal guards |
| 12 | #3 | Today + autosave, UI по design.md и instrumentation |
| 13 | #4 | Rollover + read-only archive, UI и instrumentation |
| 14 | #5 | PWA app shell/offline и SW identity/update |
| 15 | #6 | Settings, тема через #16, backup/restore, версия |
| 16 | #21 | Диагностический раздел Settings, safe JSON/report |
| 17 | #14 | Сквозная UX/a11y интеграция Today/Archive/Settings; не повтор экранов |
| 18 | #20 | Аудит и устранение пробелов end-to-end traces, не повтор logger/features |
| 19 | #7 | Release candidate: регрессия, физические устройства, подтверждённый restore, evidence |

Каждая функциональная issue реализует собственные UI, тесты и diagnostics в том же PR; #14/#20 проверяют только сквозные свойства, #7 — итоговый gate, а не отложенная реализация. Если обнаружено отсутствие обязательной приёмки предыдущей issue, переоткрыть её и восстановить gate прежде чем продолжить. #22 проверяет независимый probe; #7 подтверждает реальные сценарии готового приложения. Публикация отдельно по поручению.

## 0.2.0 — Мультимедиа

| Порядок | Issue | Единственный результат |
|---|---|---|
| 20 | #23 | Media spike: OPFS/Blob, quota, streaming, recovery, backup round-trip |
| 21 | #15 | Реализация binary adapters и локального импорта/голоса/медиа, previews, export/restore оригиналов |

## 0.3.0 — Быстрый системный приём

| Порядок | Issue | Единственный результат |
|---|---|---|
| 22 | #24 | Android Share Target + durable queue, clipboard/links, iOS fallback |

## Последующие этапы (план, ещё не исполняемые issues)

- 0.4.0: расширенные ZIP backups, диагностика целостности/квот, миграции, расписание напоминаний/копий, поиск, календарь, производительность, recovery regression.
- 0.5.0: прототип Capacitor, iOS Share Extension + App Group, native inbox, Android Intent/SAF при необходимости, реальные устройства, перенос и обновление.
- После MVP: шифрование backup, локальная блокировка и другие возможности только после согласования.

До начала незаведённого этапа создать отдельные issues и явно добавить в эту очередь через PR. Не начинать по одному лишь roadmap-пункту. Тестовые сценарии и пороги — [TESTING](TESTING.md), требования — профильные спецификации.
