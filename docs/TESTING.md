# Testing and acceptance

Документ описывает будущие проверки, не результаты уже выполненных тестов. Инструментарий и обязательные проверки определены ниже; реализация начинается в #1 и #8.

| ID | Сценарий | Ожидаемый результат |
|---|---|---|
| T01 | Первый запуск, ввод, перезапуск | Подтверждённо сохранённый текст восстановлен |
| T02 | Повторный запуск без сети | Editor и archive работают после первичного кэширования |
| T03 | 23:59 → 00:00 в открытом приложении | Старый день sealed, новый пустой, текст не потерян |
| T04 | Приложение закрыто в полночь | При открытии корректная смена даты без пустых дней |
| T05 | DST, смена зоны, откат часов | Закрытый день не открывается для изменения |
| T06 | Задержанная мутация после seal | Отказ без потери буфера; корректный recovery |
| T07 | Две вкладки и конфликт revision | Нет тихого перезаписывания |
| T08 | Ошибка commit/QuotaExceeded | Не показывается ложный статус сохранения |
| T09 | Прерванный импорт между OPFS и IDB | Восстановление pending либо явная ошибка |
| T10 | Несколько файлов, неизвестный MIME, большой файл | Сохранение оригиналов либо явный отказ без потери уже записанных данных |
| T11 | Android share text/URL/files, offline, cold start | Durable queue, однократное добавление, корректная дата |
| T12 | Share на границе полуночи, retry | Идемпотентность; нет незаконного изменения sealed day |
| T13 | Отказ микрофона, остановка записи | Редактор работает, MediaStream освобождён |
| T14 | Export → import в чистый профиль | Текст и файлы совпадают; archived days остаются read-only |
| T15 | Повреждённый ZIP, traversal, дубликат | Безопасный отказ без порчи архива |
| T16 | Обновление SW, старая вкладка, миграция | Нет потери данных, понятный blocked flow |
| T17 | Markdown с XSS, активное вложение, remote image | Нет выполнения кода и автоматической отправки личных данных |
| T18 | Крупный шрифт, клавиатура, экранный диктор | Доступный редактор, фокус и действия |

| T19 | Все темы и акценты, typography и a11y | WCAG AA для используемых пар, token-based styles, focus, reduced motion |
| T20 | 5-минутная группа: 299/300s, append/edit/IME, retry, midnight, DST/rollback | Stable IDs/order, один timestamp, нет потери текста/изменения sealed days |
| T21 | Mobile keyboard/safe-area, 320–1280px, long content/200% zoom | Caret и действия видны, нет overflow страницы, focus restore |
| T22 | Нарушение токенов/FSD/отсутствие docs | lint:styles/lint:architecture/документационный gate блокируют CI |

## Диагностика и release identity (до #7)

| ID | Сценарий | Ожидаемый результат |
|---|---|---|
| T23 | Trace/transaction/rejection, concurrent operations | Нет ложного commit; один terminal на span, корректный outcome |
| T24 | Privacy injection: synthetic text, URL, filenames, error/stack | Не попадают в store/export даже в Debug; строгая schema |
| T25 | TTL/quota/bounds/multi-tab clear/failure logger | Ограниченный журнал, корректные счётчики, дневник не изменён |
| T26 | Version/SHA/worker mismatch, dirty build | Фактическая identity или unknown, safe update |
| T27 | Settings export/clear/report, offline | Valid JSON, no network, подтверждение очистки, доступность |
| T28 | Performance Basic/Debug/Performance/Off | Измеренный overhead; нет деградации ввода и autosave |

Контракты [DIAGNOSTICS.md](DIAGNOSTICS.md), [RELEASE.md](RELEASE.md); критические privacy/trace/storage guards покрывать повышенными порогами. CI проверяет version/changelog consistency после #18. Тесты и instrumentation реализовывать в каждой соответствующей issue; #20 проверяет сквозные цепочки, #21 — UI отчёта, не после релиза.

## Инструментарий и уровни тестирования

- После #11 включить lint:styles, lint:architecture и проверку каталога UI в npm run check/CI. См. design.md §8; отдельные negative fixtures; существующие пороги не ослаблять. Модель моментов #13 входит в критические пороги покрытия. T19–T22 — до #7.

- ESLint flat config, typescript-eslint с type-aware strict/stylistic, React Hooks; ошибки и предупреждения блокируют проверку. Prettier и EditorConfig отдельно от анализа. TypeScript strict + noUncheckedIndexedAccess, exactOptionalPropertyTypes, noImplicitReturns, noFallthroughCasesInSwitch. Без необоснованных any, @ts-ignore, отключений правил и проигнорированных promises.
- Vitest + V8 coverage: чистая доменная логика, Clock, lifecycle, очереди, валидация; fake timers и инъекция времени вместо ожидания. React Testing Library/user-event и DOM environment для поведения UI. fake-indexeddb для интеграций, реальные browser tests для проверки поведения браузера. Все инструменты — devDependencies.
- Playwright: Chromium и WebKit, desktop и мобильный viewport, production preview, независимые contexts. Проверки реального Android/iOS обязательны для подтверждения системных API; эмуляция не является их заменой.
- Тесты проверяют публичное поведение и инварианты, а не детали реализации. Для исправления дефекта — воспроизводящий regression test. Позитивные и негативные сценарии, отказ хранилища, конфликты и восстановление. Fixtures только синтетические, без пользовательских данных.
- Стабильность: никакой зависимости от реального времени, сети или порядка тестов; ожидать наблюдаемого состояния, не использовать произвольные sleep. Не пропускать падающие тесты и не считать flaky pass успехом.

## Порог покрытия

Начальный обязательный порог для написанного production-кода: statements/lines/functions ≥ 80%, branches ≥ 70%. Для реализованных критических модулей core/domain, core/day-lifecycle, core/storage и логики восстановления: statements/lines/functions ≥ 90%, branches ≥ 85% по каждому критическому модулю (контролировать отдельными glob thresholds, когда появятся файлы). При появлении очереди записи, share/import и миграций включать их в критический набор независимо от расположения. Включать в измерение неимпортированные production-файлы; исключать только декларации, generated code и обоснованные технические точки входа, не бизнес-логику. Документировать исключения. Не снижать пороги ради зелёного CI; покрытие не заменяет T-сценарии. Порог не означает, что код уже существует или тесты уже прошли.

## Команды и CI

Обязательная последовательность pre-merge и post-merge проверок, закрытия issue и перехода к следующей — AGENTS.md §2. Пустой список checks, skipped/cancelled не равны успешному CI.

- npm ci — чистая воспроизводимая установка по lockfile; закрепить поддерживаемую Node LTS.
- npm run lint / lint:fix — проверка без warnings и явное исправление.
- npm run format / format:check — форматирование и проверка без изменения файлов.
- npm run typecheck — без emit; npm test — watch; npm run test:run — однократный запуск; npm run test:coverage — тесты с порогами; npm run build — production build.
- npm run check — format:check → lint → typecheck → test:coverage → build. npm run test:e2e — Playwright; отдельный CI job.
- GitHub Actions на каждый PR и push в main: чистая установка, check, E2E. Стабильные имена checks, минимальные permissions, timeout/concurrency, фиксированные версии actions, отчёты и traces с синтетическими данными. Не скрывать ошибки через continue-on-error или passWithNoTests.
- Dependabot: npm и GitHub Actions, weekly, без auto-merge; security triage, обновления проходят тот же CI. Не использовать audit fix --force.
- Не сливать изменения с красными проверками. Защиту ветки/ruleset настроить отдельным поручением владельца; до этого соблюдение правила merge организационное. Настройки репозитория не менять самовольно.

## Устройства

Desktop Chromium для базовой разработки; реальный Android Chrome с установленной PWA; реальный iPhone Safari с установленным web app. Дополнительно проверить unsupported browser, private mode и отсутствие OPFS. Нативный этап: Android Intent и iOS Share Extension на физических устройствах. Эмуляция desktop не подтверждает реальную системную интеграцию.

## Release gate

Проверить build, typecheck, lint, unit и релевантные browser tests; критические T01–T08 и T14 до повседневного использования с реальными записями. Для каждой платформенной возможности указать ОС, браузер, версию, результат и ограничения. Проверка производительности: холодный старт, крупный архив, длинный текст, импорт видео на телефоне; задать измеренные baseline, затем бюджеты. Не публиковать релиз с известной тихой потерей данных.

## Local-first storage gate (ADR-018, #22/#23)

| ID | Сценарий | Ожидаемый результат |
|---|---|---|
| T29 | IDB complete vs request success, strict/default, force-close/reload, continuous typing | Нет false saved; подтверждённые данные восстановлены в проверенных условиях, задержки и риск неподтверждённого ввода измерены |
| T30 | persist denied, unavailable OPFS, low quota, storage failure | Явный статус/ошибка, корректный IDB Blob fallback там, где допустим; буфер для retry/copy, никакого автоудаления |
| T31 | Directory permission revoke/restart, missing picker, manual export/share | Безопасный fallback; export handed off не равно verified backup; проверка Android/iOS |
| T32 | Interrupted backup, wrong checksum, clean-profile round-trip, origin clear (synthetic only) | Последняя целая копия не разрушена; canonical moments/metadata и sealed state восстановлены, конфликт без overwrite |
| T33 | OPFS partial write, stale pending, backend change, large file, low memory | Идемпотентное recovery, доступность старых backend refs, bounded memory, сохранность единственной копии |
| T34 | Stable origin, PWA update, origin migration | Данные остаются при обновлении origin; перенос через проверенный export/import; новый origin не выдаётся за старый |

T29–T32/T34 в применимой текстовой части до #7; T30/T32/T33 для медиа до 0.2.0. Не выполнять разрушительные проверки на реальных дневниках. Указать OS/browser/version/device, замеры и неподтверждённые случаи; эмуляция не заменяет устройства. #22 — текстовый/backup probe; #23 — медиа probe; #7 — физическая проверка готового текстового приложения. Каждый issue закрывается только по gate AGENTS.md §2 с собственным evidence. Порядок — ROADMAP.
