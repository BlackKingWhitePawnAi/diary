# UI catalog — Diary

Нормативная спецификация: [design.md](../design.md), epic #9, типизированная дизайн-система #16 → implementation #12. Сейчас библиотека не реализована; ниже planned inventory, а не доступные API. Storybook не создавать.

## Каталог

| Компоненты | Целевой модуль | Статус |
|---|---|---|
| Text, Heading, TimeText | src/shared/ui | planned |
| Icon, Button, IconButton | src/shared/ui | planned |
| Stack, Inline, Container, Divider | src/shared/ui | planned |
| Textarea, TextField | src/shared/ui | planned |
| Dialog, Sheet, Menu | src/shared/ui | planned |
| Switch, RadioGroup, SegmentedControl, ColorSwatch, SettingsRow | src/shared/ui | planned |
| Status, Toast, Progress, EmptyState | src/shared/ui | planned |
| Toolbar, Surface | src/shared/ui | planned |

MomentGroup, AttachmentPreview/FileRow/AudioPlayer, DayHeader/DayTimeline/CaptureToolbar, SaveStatus — domain compositions в entities/widgets/features, не shared. Реализовывать по необходимости; не создавать пустой код для галочки.

## Шаблон документа компонента

Создавать docs/ui/<Component>.md в PR с реализацией публичного shared/ui API; заменить planned на implemented со ссылкой. Не заявлять наличие props до реализации.

- Назначение и когда не использовать.
- Публичный import path, typed props, defaults, variants/size, children/slots/ref.
- Семантика HTML, keyboard, aria-label, focus и restore, touch area.
- Состояния default/hover/pressed/focus/disabled/loading/error/empty (по применимости).
- Typography contract: для каждого текстового слота указать typed role, default и разрешённые variants; см. [матрицу-заготовку](typography.md). Для компонента без текста — N/A.
- Semantic token dependencies, обе темы и акценты, reduced motion, long content.
- Минимальные JSX-примеры с синтетическими данными.
- Ограничения, ошибки, безопасное использование.
- Ссылки на RTL/Vitest/E2E тесты и фактические файлы.

Перед добавлением компонента агент читает design.md, этот каталог и существующие contracts. Если паттерн уже есть — переиспользовать/расширить его. Стили только через токены; изменения API и docs вместе. Guard #11 проверяет полноту типографических контрактов и наличие документации, а не имитацию реализованной библиотеки.
