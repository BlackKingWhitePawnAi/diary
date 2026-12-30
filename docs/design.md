# Diary — Design system

Статус: нормативная спецификация v0.1 (30.12.2026), CSS-фундамент и FSD-каркас добавлены как заготовки для агентов; типизированная система тем (#16), React, компоненты и CI ещё предстоят. Изменения токенов и контрактов сначала в этом документе, затем код, тесты и каталог компонентов. Продуктовые инварианты из PRODUCT/STORAGE/SECURITY обязательны.

## 1. Принципы

- Большой текст, маленький интерфейс. Дневник — одна страница на день, а не dashboard. При открытии сразу сегодняшняя запись и нативная клавиатура (автофокус best effort). Не требовать заголовок, кнопку создания или выбора шаблона.
- Apple system UI как ориентир: ясная иерархия, мягкие заголовки, округлые компактные controls, системные диалоги и естественные переходы. Не копировать проприетарные ресурсы SF Symbols и не эмулировать системную клавиатуру. Референсы владельца: тёмный редактор с компактной панелью над клавиатурой; Vivid Journal — тёплая бумага и одна страница на день. Не заимствовать трекеры/виджеты.
- Тёплые нейтральные фоны, приглушённая старая бумага как дефолтный акцент. Контраст и читаемость важнее пастельности. Без декоративных градиентов, повсеместных карточек, тяжёлого blur, постоянных нижних табов и полноэкранных onboarding.
- Local-first, offline, нативные web controls, минимум runtime dependencies. Все примеры — синтетические.

## 2. Типографика

Системный стек: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, system-ui, sans-serif`; моноширинный — `ui-monospace, SFMono-Regular, Consolas, monospace`. Не поставлять SF Pro, веб-шрифты и внешние ресурсы. Размеры CSS rem (корень 100%, ниже значения при 16px), line-height безразмерный, без запрета масштабирования. UI не меньше 13px, длинное чтение 19px; поля ввода >=16px. Вес 400/500/600/700; не использовать тонкие начертания для метаданных.

| Роль | size / line-height / weight |
|---|---|
| date-title | 1.5rem (24) / 1.25 / 600 |
| heading-1 Markdown | 1.625rem (26) / 1.25 / 600 |
| heading-2 | 1.375rem (22) / 1.3 / 600 |
| heading-3..6 | 1.1875rem (19) / 1.4 / 600 |
| journal-body (редактирование и чтение) | 1.1875rem (19) / 1.55 / 400 |
| ui-body | 1rem (16) / 1.4 / 400 |
| ui-label | .875rem (14) / 1.4 / 500 |
| caption / timestamp | .8125rem (13) / 1.4 / 400 |
| code | 1rem (16) / 1.5 / 400 |

Токены `--font-family-body`, `--font-family-mono`, `--font-size-<role>`, `--line-height-<role>`, `--font-weight-<role>`. Метка времени — tabular-nums. Markdown: списки, цитаты, ссылки подчёркнуты, code blocks горизонтально прокручиваются отдельно; безопасный renderer без произвольного HTML/автозагрузки удалённых картинок. Текст сохраняет переносы, длинные URL/слова не ломают viewport. Размер контента ограничен 68ch, на мобильном — вся доступная ширина.

## 3. Цветовые токены

Цепочка: единый типизированный источник (#16) → palette primitives → semantic token contract / CSS variables → component recipes → CSS Modules или согласованный библиотечный styling mechanism. Текущий CSS — исходные значения, не окончательный ручной реестр. Компоненты не знают hex и названия палитр. Нейтральные цвета не меняются с accent. Все перечисленные hex — исходные значения, подлежат автоматической проверке контраста до merge; при несоответствии менять спецификацию, а не локальный CSS.

| Semantic token | Light | Dark |
|---|---|---|
| --color-bg | #F7F3EA | #1B1A17 |
| --color-surface | #FFFCF5 | #25231F |
| --color-surface-raised | #EDE7DB | #302D27 |
| --color-text | #292720 | #F1EDE3 |
| --color-text-secondary | #59544A | #BFB7A8 |
| --color-text-muted | #696358 | #AAA294 |
| --color-divider | #DCD5C8 | #49443A |
| --color-border-control | #8C8271 | #8D8473 |
| --color-danger | #9C3733 | #F2A29C |
| --color-success | #386345 | #9BC4A0 |
| --color-warning | #79551D | #E4BF77 |

Акцентные роли: `--color-accent` (заливка), `--color-on-accent` (текст/иконка на ней), `--color-accent-soft` (слабая заливка), `--color-accent-ink` (текст/ссылки/фокус на обычном фоне). Дополнительные semantic tokens: focus-ring (accent-ink, внешний offset на нейтральной/soft поверхности), focus-on-accent (on-accent для внутреннего индикатора), selection (accent-soft + text), disabled (surface-raised + text-muted), scrim (light #292720 с 42% opacity; dark black с 64% opacity), shadow. Светлый text-muted уточнён до #696358 для AA на surface-raised. Disabled — не единственный индикатор состояния. Ошибки/успех не кодировать только цветом.

| Preset | Light accent / on / soft / ink | Dark accent / on / soft / ink |
|---|---|---|
| paper (default) | #E8D4A0 / #40351E / #F1E6C8 / #79551D | #D9BF83 / #302615 / #393221 / #E4C990 |
| sage | #C5D7B8 / #293C27 / #E4ECDD / #365C38 | #AFC7A1 / #25351F / #29382A / #B9D5AB |
| rose | #E5C2C5 / #512E34 / #F4E3E4 / #8B424E | #D6AAB0 / #42242B / #402B32 / #E6B8BF |
| lavender | #D4C9E9 / #372B50 / #EAE4F4 / #614789 | #C6B4E2 / #322442 / #352D43 / #D5C3EF |
| sky | #BFD7E4 / #263D4D / #E1EDF3 / #345D76 | #A8C9DD / #1E3445 / #273844 / #B5D7EA |

Контраст WCAG 2.2 AA: обычный текст >=4.5:1, крупный >=3:1, значимые границы/иконки/focus >=3:1 относительно соседнего фона. Проверять все используемые пары обеих тем и всех пресетов (включая soft и состояния). Divider декоративный, не заменяет border-control. Тема system/light/dark независимо от accent; default system/paper. Сохранение через settings adapter локально, отсутствие FOUC насколько возможно, system changes live только в system. Применять color-scheme для нативных полей. Не давать произвольный hex в MVP.

### Развитие: типизированная дизайн-система (#16)

После #10, до #11/#12 агент выбирает специализированную библиотеку токенов/тем, совместимую с React + Vite + strict TS, без обязательного полного UI-kit. Кандидаты для исследования: vanilla-extract, Panda CSS, Style Dictionary с theme adapter; это не утверждённые зависимости. Проверить актуальные официальные docs, лицензии, maintenance, размер и build/runtime cost, CSS variables, typed variants, local-first. Выбрать один подход и записать ADR. CSS Modules остаются исходным подходом до ADR; не поддерживать два конкурирующих styling механизма.

Канонический источник (TS или типизированная схема библиотеки) порождает CSS variables и typed public API из одной структуры. Не вести CSS и TS вручную параллельно. Предлагаемый FSD сегмент src/shared/theme: публичный index.ts, semantic token contract, ThemeMode/AccentPreset/ResolvedTheme, TypographyRole, component recipes, provider/controller и settings port (конкретная организация по ADR). App подключает provider; core не зависит от UI. Контракт не позволяет неизвестные роли/variants; raw palette скрыта от компонентов. Генерация детерминирована; #16 проверяет parity/drift тестами, #11 добавляет общие guards в CI. Сохранить исходные значения, 102 contrast checks, safe-area, reduced motion и независимость accent от theme mode; не допускать remount редактора при изменении темы. Provider не требует внешнего сервиса, preferences валидируются, отказ хранения не ломает приложение.

### Типографика как компонентный контракт

Роли выше — базовый минимум, а не только стили body/headings. Типографический рецепт объединяет font family/size/weight/line-height, при необходимости letter-spacing/numeric variant/wrapping; color отдельная semantic role. Semantic HTML не зависит от visual role. Типографика задаётся для всех текстовых слотов shared/ui и domain UI (включая placeholder, helper/error, подписи, меню, диалоги, metadata, статусы, Markdown editor/read mode). Для иконок и layout без текста — N/A. До #12 подготовить и согласовать матрицу component/slot → TypographyRole / default / allowed variants по [заготовке](ui/typography.md). Все новые текстовые слоты обязаны иметь typed role и тест; raw font properties и произвольные font props запрещены. Поддержать 19px дневника, поля >=16px, системный font stack, 200% text resize и длинные строки.

## 4. Геометрия и motion

| Группа | Токены / значения |
|---|---|
| spacing | --space-0/1/2/3/4/5/6/8/10/12 = 0/4/8/12/16/20/24/32/40/48px (rem) |
| radius | --radius-sm/md/lg/xl/pill = 8/12/16/24px/9999px |
| icons | --icon-sm/md/lg = 16/20/24px; stroke 1.75 на viewBox 24; округлые caps/joins |
| controls | --control-compact = 32px visual; --touch-target = 44px min width/height (предпочтительно 48 на Android); gap >=4px; hit areas не перекрываются |
| layout | --page-gutter = 16px mobile / 24px wider; --content-max = 68ch; --toolbar-height = 44px minimum; --focus-width = 2px; --focus-offset = 2px; --border-width = 1px |
| elevation | --shadow-sm: 0 2px 8px rgba(38,30,15,.08) light; dark аналог с чёрным .24; --shadow-overlay: 0 8px 24px rgba(38,30,15,.14), dark .35; border/fallback без blur |
| layers | --z-header=10, --z-toolbar=20, --z-overlay=30, --z-toast=40; overlay stack контролируется app |
| motion | --duration-press=100ms; --duration-fast=160ms; --duration-normal=240ms; --duration-slow=320ms; --ease-out=cubic-bezier(.2,.8,.2,1); --ease-in-out=cubic-bezier(.4,0,.2,1) |

Ритм: 8px внутри связанных элементов, 16px между абзацем/вложением, 24–32px между моментами, 4–8px между timestamp и содержимым. Заголовок/toolbar не занимают лишнюю высоту; desktop центрирует контент. Системные safe-area env() — через layout tokens; не дублировать их на вложенных уровнях. Ориентиры viewport 320, 360, 390, 768, 1280 CSS px, без горизонтального скролла страницы. dvh + fallback, VisualViewport feature detection только при необходимости; клавиатура не перекрывает caret и действия, без скачков на focus/IME. Motion: opacity/transform, лёгкое press состояние, sheet снизу, fade/slide навигация без задержки ввода/сохранения, не анимировать каждый символ; prefers-reduced-motion отключает перемещение и необязательные переходы. Blur опционален с непрозрачным fallback; не блокировать рендер.

## 5. FSD и библиотека UI

Целевая структура (заменяет прежние components/hooks/styles; см. ARCHITECTURE):
- src/app/ — bootstrap, providers, global styles/theme wiring, navigation, lifecycle.
- src/pages/{today,memories,settings}/ui — сборка экранов.
- src/widgets/{day-header,day-timeline,capture-toolbar}/ui — композиция.
- src/features/{editor,attachments,share-target,voice-recorder,backup,settings}/ — ui/model/api по необходимости.
- src/entities/{day,moment,attachment}/ — model/ui; бизнес-инварианты и use cases не в UI.
- src/shared/ui/ — переиспользуемые primitives без знания Diary.
- src/shared/styles/ — tokens.css, themes.css, typography.css, reset.css; src/shared/lib/ — общие утилиты; src/shared/api/ — platform/storage adapters при необходимости.
- src/core/ — существующий проектный план headless domain/ports/storage/lifecycle/platform как отдельное техническое ядро, не FSD слой UI; не дублировать domain в entities. Core не импортирует FSD/UI; shared UI не импортирует core. Features/entities model или app composition используют публичные core ports/services; конкретные adapters подключаются в composition root, React не обращается к IDB/OPFS.

Импорт сверху вниз app → pages → widgets → features → entities → shared (можно пропускать слои). Между слайсами одного уровня запрещены прямые импорты; исключение только документированный @x при реальной связи entities. Публичный index.ts каждого slice; внутри slice относительные импорты без barrel cycles. Не создавать пустые слои/папки ради схемы. UI на CSS Modules до ADR #16; выбранный механизм должен обеспечивать те же границы, token contract и отсутствие разрозненных стилей; глобальный CSS только reset/tokens/themes/типографическая база. React props variants/size/disabled/loading, не произвольные цвета/размеры. Icons локальный единый Icon registry (свои SVG или совместимые по лицензии, без отдельного пакета по умолчанию), currentColor, aria-hidden если decorative, label у icon-only controls.

| Компоненты shared/ui | Контракт |
|---|---|
| Text, Heading, Timestamp (generic TimeText) | semantic HTML, role-based typography, time datetime |
| Icon, Button, IconButton | variants primary/secondary/ghost/danger, compact/regular, disabled/loading, aria-label, focus-visible |
| Stack, Inline, Container, Divider | токенизированные gap/padding/width, responsive, без произвольных чисел |
| Textarea, TextField | native input, label/error, ref, IME, paste, selection, не сбрасывать caret |
| Dialog, Sheet, Menu | focus restore, Escape/back, accessible name, modal focus trap, scroll lock, safe area |
| Switch, RadioGroup, SegmentedControl, ColorSwatch, SettingsRow | нативная семантика, selected/disabled, keyboard navigation |
| Status, Toast, Progress, EmptyState | polite live region при смене статуса, persistent error/retry, не скрывать critical |
| Toolbar, Surface | доступная композиция, адаптивный overflow, без лишних карточек |

Domain UI (не shared): MomentGroup, AttachmentPreview/FileRow/AudioPlayer, DayHeader, DayTimeline, CaptureToolbar, SaveStatus — размещать по FSD и переиспользовать primitives. Media preview не загружает всё при старте; не рендерить активное содержимое как доверенное. Все states: default/hover (pointer fine)/pressed/focus-visible/disabled/loading/error/empty по применимости; touch не зависит от hover. Native controls предпочтительнее самодельных.

## 6. Главный экран и моменты

Header: день недели и дата, архив и настройки компактными иконками (с доступными именами); небольшой статус сохранения, ошибка с retry и recovery. Основной экран — текущий дневной Markdown в хронологии. Один timestamp на группу, затем текст/вложения в порядке приёма, без bubble/card для каждого абзаца. Плавающая компактная toolbar над клавиатурой или внизу safe-area: плюс/фото/голос/ссылка по мере доступности, остальные действия в sheet; форматирование Markdown вторично, не создавать WYSIWYG и не заменять клавиатуру. При старте курсор в активном моменте/конце; предыдущие моменты сегодня доступны явным редактированием без изменения их времени. Архив использует тот же typography/preview, но read-only. Не перехватывать системный undo/IME; не переустанавливать фокус при autosave, import, theme changes.

### Правило 5 минут (проектное уточнение)

Фиксированное окно от первого содержательного события группы, не скользящее. [start, start+300s), ровно 300s — новая группа при следующем новом содержательном событии. Не создавать пустые группы/дни по таймеру. Пример: 10:00 текст, 10:04 фото → 10:00; 10:05 ссылка → 10:05; 10:09 голос → 10:05; 10:10 текст → 10:10. Не группировать между DayKey. Использовать Clock и UTC instants, хранить исходную локальную метку/offset и stable IDs; время определяется при приёме, а не завершении импорта. Одновременные события — стабильный transaction order, retry идемпотентен. При откате часов или неоднозначном порядке не переписывать существующие группы; определить безопасную стратегию в core, тестировать. Группировка не зависит от рендера/debounce. Новая запись текста после окна начинает новый момент; правка существующего текста/undo не создают отметку и не меняют исходную. Непрерывный ввод/IME не дробить посреди слова/композиции: граница при следующем явном append/новой сессии ввода после безопасного завершения текущего ввода; autosave не считается событием. Точные правила определения append-сессии закрепить тестами до реализации; не терять ввод и не изменять старые дни. Время показывать один раз (HH:mm локального времени при записи, не пересчитывать задним числом при смене зоны). Импортированный файл не получает новый timestamp при retry.

Один Day остаётся единицей хранения/экспорта/seal. Предлагаемый контракт — стабильные Moment IDs, ordered text/attachment references, createdAt и local display time; хранить атомарно с Day revision, один канонический источник содержимого (не две независимо редактируемые копии Markdown и moments). В #13 до #2/#3 закрепить headless schema и чистую логику, экспорт memory.md + metadata и неразрушающее восстановление legacy Markdown без вымышленных времён. Sealed days не перегруппировывать и не редактировать; delayed imports — по STORAGE. Синтетические тесты 299/300s, несколько элементов, повтор, редактирование, midnight, DST/clock rollback, конфликт вкладок, restore/legacy, непрерывный ввод и IME.

## 7. Быстрый импорт

Цель: одно действие для выбора материала, без обязательного заголовка/подтверждения для поддерживаемых входящих данных. Плюс → системный picker (files multiple, media, camera при поддержке), paste из нативного textarea / явного user gesture, audio record → stop/preview/save, link → plain Markdown URL; desktop drag/drop optional. Импорт добавляет в момент по времени приёма, не нарушает caret/порядок. Pending/ready/failed показывать рядом с материалом; прогресс если известен, cancel/retry по безопасному контракту; оригинал сохраняется до commit, статус success только после durable commit. Не требовать clipboard permission на старте, не отправлять данные наружу, не терять буфер при отказе. Не обещать системный share на iOS PWA; Android Share Target отдельный этап, iOS native/fallback согласно PLATFORM. В 0.1.0 текст/ссылки через нативную вставку; медиа UI и реальный импорт 0.2.0, share 0.3.0. Не показывать неработающие buttons.

## 8. Документация компонентов и enforcement

Storybook НЕ добавлять. Создать docs/ui/README.md (каталог, расположение, назначение, status planned/implemented) и docs/ui/<Component>.md для каждого реализованного публичного компонента: import path, назначение/не использовать когда, typed props/variants/defaults, slot/ref, keyboard/ARIA, states, tokens, примеры JSX (light/dark/long content), ошибки/ограничения, ссылки на tests. Обновлять в том же PR; не описывать planned как implemented. Демо допустимо только в тестах/fixtures, не в production navigation.

Строго запрещены hardcoded hex/rgb/hsl, raw font-size/weight/line-height, gap/padding/margin/radius/shadow/duration/z-index, дублированные global classes, произвольные inline styles и локальные копии UI controls вне token definitions/reset/документированных технических исключений. Layout intrinsic values 0/auto/100%/fr, breakpoint definitions, SVG geometry, динамическая измеренная геометрия допустимы по явному allowlist с причиной; пользовательские данные не становятся CSS. Feature-specific layout использует токены, не создаёт новые примитивы вместо shared. Новое значение — сначала обновить спецификацию и central token, новый reusable pattern — добавить/расширить компонент с тестом и документацией. Запрет `!important` без обоснования.

Автоматизировать ESLint import boundaries и CSS token guard (Stylelint или маленький AST-based dev script; без runtime dependency, не regex-only обход), проверять TSX inline style/цветовые literals и CSS Modules или согласованный механизм #16, включая drift CSS↔TS, raw palette imports, неизвестные typography variants и отсутствующие text-slot contracts, allowlist scoped, негативные fixtures. `npm run lint:styles` и `lint:architecture` входят в `npm run check`/CI, предупреждения блокируют. Проверять public API и существование docs для реализованных компонентов. Тесты RTL (roles/keyboard/focus/states), Vitest (theme persistence, contrast, grouping), Playwright Chromium/WebKit (320–1280, dark/light/presets, 200% zoom/text resize, reduced motion, keyboard/long text, no horizontal overflow, editor persistence/import errors). Screenshot checks optional с синтетическими данными, не заменяют behavioral tests. Реальные Android/iOS: keyboard, safe-area, paste/share при доступности; эмуляция не равна устройствам. Проверки из TESTING и пороги покрытия не ослаблять.

## 9. Definition of Done

Порядок этапов — ROADMAP. CSS foundation #10, typed contract #16, guards #11 и shared/ui #12 до экранов; #14 — сквозная UX/a11y приёмка, не повторная реализация экранов. Каждый UI PR: нет неразрешённых стилей/импортов, переиспользованы компоненты, документация актуальна, доступны keyboard/focus/reader, обе темы и все используемые accent presets, reduced motion, мобильная клавиатура, ошибки/пустые состояния, нет потери данных. Зелёные lint/style/architecture/typecheck/tests/coverage/build/E2E по AGENTS и TESTING; проверенные платформы и ограничения указаны. Не считать дизайн утверждённым по одному скриншоту; не публиковать релиз автоматически.
