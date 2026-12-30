# Typography — матрица-заготовка для агентов

Статус: planned, уточнить и реализовать typed recipes в #16/#12; domain UI — #3/#4/#6/#21/#15/#24; #14 — сквозная приёмка. Это проектный контракт, не существующие React props. Роли и размеры определяет [design.md](../design.md), не эта таблица; если потребуется новая роль, добавить в единый typed token registry и обновить spec. Visual role независима от semantic HTML.

| Компонент / группа | Текстовый слот → предлагаемый default role |
|---|---|
| Text | content → ui-body (explicit typed role) |
| Heading | content → heading-1..6 или date-title по visual role |
| TimeText | time → timestamp (tabular-nums) |
| Button | label → ui-label; regular при необходимости ui-body |
| IconButton, Icon | N/A; accessible name обязателен |
| Stack, Inline, Container, Divider, Surface | N/A; children сохраняют свои роли |
| Textarea, TextField | input/placeholder → ui-body (editor: journal-body); label → ui-label; helper/error → caption |
| Dialog, Sheet | title → heading-2; description/content → ui-body; actions → Button label |
| Menu | item → ui-body; group/shortcut → caption |
| Switch, RadioGroup, SegmentedControl | label → ui-label; description/helper/error → caption |
| ColorSwatch | label → ui-label; selected hint → caption |
| SettingsRow | title → ui-body; subtitle/value → ui-label или caption по контракту |
| Status, Toast | title → ui-label; message → ui-body; secondary → caption |
| Progress | label → ui-label; value → caption (tabular-nums) |
| EmptyState | title → heading-2; description → ui-body; action → Button label |
| Toolbar | action labels → Button/IconButton contract; overflow → Menu contract |
| DayHeader | date → date-title; weekday → caption |
| DayTimeline, MomentGroup | timestamp → timestamp; text → journal-body |
| Markdown editor/reader | body/list/quote/link → journal-body; headings → heading-1..6; code → code; ссылки сохраняют visual role и semantic accent |
| AttachmentPreview, FileRow | filename → ui-body; type/size/status → caption; controls → Button/IconButton |
| AudioPlayer | duration → timestamp (tabular-nums); labels → ui-label |
| CaptureToolbar | text actions → Button/Menu contract; icons N/A |
| SaveStatus / import status | state → caption; retry → Button; error detail → ui-body |

## Правила завершения #16

- Разделить defaults и allowed variants для каждого слота; недопустимые role names/variants не компилируются. Привязать matrix к typed recipes, исключить ручное дублирование размеров.
- Роль может быть shared; не изобретать отдельную типографику для каждой кнопки. Объединять family/size/weight/line-height, необходимые letter-spacing/numeric/wrapping; цвет отдельно.
- Input >=16px, journal-body 19px при корневом 16px; не блокировать zoom. Проверить 200% текст, русский, длинные имена/URL, обе темы. Placeholder не должен заменять label.
- Каждый компонент и новый текстовый слот — обязательный recipe reference, docs и behavioral/computed-style test. N/A только при отсутствии визуального текста. Не выдавать эту матрицу за реализованные API.
