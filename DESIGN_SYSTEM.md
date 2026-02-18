# Design System — Nimbus HR

Руководство по стилям для проекта Nimbus HR. Используйте эту документацию при создании новых компонентов и страниц.

---

## 🎨 Цветовая палитра

### Основные цвета (Slate)

**Фон приложения:**
- `bg-[#F7F8FA]` — основной фон приложения (светло-серый)
- `bg-white` — фон карточек и контента
- `bg-slate-50` — фон для блоков с информацией, подложки
- `bg-slate-100` — фон для табов, hover-эффектов

**Текст:**
- `text-slate-900` / `text-[#1E293B]` — основной текст (заголовки, важная информация)
- `text-slate-700` — вторичный текст
- `text-slate-600` — третичный текст
- `text-slate-500` — метаданные, описания
- `text-slate-400` — лейблы, вспомогательный текст
- `text-slate-300` — неактивный текст

**Границы и разделители:**
- `border-[#E5E7EB]` или `border-slate-200` — основные границы
- `border-slate-100` — легкие разделители
- `bg-slate-200` — разделители (вертикальные линии)

### Семантические цвета

**Primary / Акцент (Purple):**
- `bg-purple-600` — primary кнопки, акцентные элементы
- `bg-purple-700` — hover состояние для purple-600
- `bg-purple-500` — активные границы, фокус
- `bg-purple-100` — светлый фон для бейджей
- `text-purple-600` — акцентный текст
- `text-purple-700` — текст на светлом фоне
- `border-purple-200` — границы для акцентных элементов
- Используется для: primary кнопки, выбранные состояния, обязательные поля, AI элементы

**Успех / Положительное (Emerald):**
- `bg-emerald-50` — светлый фон для бейджей
- `bg-emerald-100` — фон для статусов/меток
- `bg-emerald-400` — прогресс-бары, акценты
- `text-emerald-600` — успешные действия
- `text-emerald-700` — текст на светлом фоне
- `border-emerald-200` — границы для статусов
- HEX: `#6EE7B7` — для графиков

**Предупреждение / Среднее (Amber/Orange):**
- `bg-amber-50` — светлый фон
- `bg-amber-100` — фон для предупреждений
- `bg-amber-300` / `bg-amber-400` — прогресс-бары
- `text-amber-600` — предупреждающий текст
- `text-amber-700` — текст на светлом фоне
- `bg-orange-100` — альтернативный фон
- `text-orange-700` — альтернативный текст
- HEX: `#FCD34D` (amber), `#FDBA74` (orange) — для графиков

**Ошибка / Критическое (Red):**
- `bg-red-50` — светлый фон для алертов
- `bg-red-100` — фон для ошибок
- `bg-red-300` / `bg-red-400` — прогресс-бары, акценты
- `bg-red-500` — нотификации
- `text-red-600` — текст ошибок
- `text-red-700` — текст на светлом фоне
- `border-red-200` — границы для алертов
- HEX: `#FCA5A5` — для графиков

### Цветовая логика по рейтингу (score)

**Для оценок от 1 до 5:**
```
< 3.0   → Красный   (red-100, red-700)
< 3.5   → Оранжевый (orange-100, orange-700)
< 4.0   → Жёлтый    (amber-50, amber-700)
< 4.5   → Зелёный   (emerald-50, emerald-700)
≥ 4.5   → Зелёный   (emerald-100, emerald-700)
```

**Для прогресс-баров:**
```
< 3.5   → bg-red-300 / bg-red-400
< 4.0   → bg-amber-300 / bg-amber-400
≥ 4.0   → bg-emerald-400
```

---

## 📏 Типографика

### Шрифт
- **Семейство:** Inter (Latin + Cyrillic)
- **CSS Variable:** `--font-sans`
- **Применение:** `font-sans antialiased`

### Размеры текста

**Заголовки:**
- `text-[20px]` — h1, основной заголовок страницы
- `text-[18px]` — h2, крупные подзаголовки
- `text-[16px]` — h3, эмодзи и акценты
- `text-[15px]` — крупные значения в статистике
- `text-[14px]` — подзаголовки секций
- `text-[13px]` — заголовки карточек, табов

**Основной текст:**
- `text-[13px]` — основной размер текста, кнопки, табы
- `text-[12px]` — вторичный текст, метаданные, описания
- `text-[11px]` — мелкий текст, лейблы, вспомогательная информация
- `text-[10px]` — очень мелкий текст, подписи к графикам
- `text-[9px]` — минимальный размер (бейджи, метки)

**Особые случаи:**
- `text-[48px]` — очень крупные цифры (главная статистика)
- `text-[32px]` — крупные цифры (оценки, рейтинги)

### Начертания
- `font-black` — очень жирный (для крупных цифр: 48px, 32px)
- `font-bold` — жирный (для важных значений, заголовков)
- `font-semibold` — полужирный (заголовки, акценты)
- `font-medium` — средний (лейблы, подзаголовки)
- `font-normal` — обычный (основной текст)

### Дополнительные стили
- `uppercase tracking-wider` — для мелких лейблов (text-[11px])
- `leading-none` — для крупных цифр
- `leading-relaxed` — для текстовых блоков

---

## 🎯 Отступы и размеры

### Основные отступы (gap/space)
- `gap-1` (4px) — минимальные отступы
- `gap-2` (8px) — между иконками и текстом
- `gap-3` (12px) — стандартные отступы
- `gap-4` (16px) — между блоками
- `gap-6` (24px) — между секциями
- `mb-3` / `mb-4` — отступы снизу для заголовков

### Padding
- `p-1` (4px) — для табов
- `p-4` (16px) — для карточек
- `p-5` (20px) — для информационных блоков
- `p-6` (24px) — для основного контента страницы
- `px-2` / `py-0.5` — для бейджей
- `px-2.5` / `py-1` — для крупных бейджей
- `px-4` / `px-6` — горизонтальные отступы в карточках

### Размеры компонентов
- `h-8` — стандартная высота для Select, кнопок
- `h-9` — стандартная высота кнопок (default)
- `h-11` — высота header
- `w-48` — ширина селекторов
- `w-64` — ширина широких селекторов
- `max-w-6xl` — максимальная ширина контента

---

## 🎴 Компоненты UI

### Card (Карточки)
```tsx
<Card className="...">
  <CardHeader>
    <CardTitle className="text-[14px]">Заголовок</CardTitle>
    <CardDescription className="text-[12px] text-slate-500">
      Описание
    </CardDescription>
  </CardHeader>
  <CardContent>
    {/* Контент */}
  </CardContent>
</Card>
```

**Стили карточек:**
- Базовые: `rounded-xl border shadow-sm`
- Фон: `bg-white`
- Padding: `p-6` (по умолчанию)

### Button (Кнопки)
```tsx
<Button variant="default" size="default">
  Кнопка
</Button>
```

**Варианты:**
- `default` — основная кнопка (primary)
- `outline` — кнопка с границей
- `ghost` — прозрачная кнопка
- `destructive` — опасное действие

**Размеры:**
- `xs` — h-6, text-xs
- `sm` — h-8
- `default` — h-9
- `lg` — h-10

### Badge (Бейджи)
```tsx
<Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">
  Активен
</Badge>
```

**Стили:**
- Размер текста: `text-xs` (или text-[10px] для мелких)
- Padding: `px-2 py-0.5` или `px-2.5 py-1`
- Скругление: `rounded-full` или `rounded-md`
- Начертание: `font-medium` / `font-semibold`

### Tabs (Табы)
```tsx
<Tabs value={activeTab}>
  <TabsList className="bg-slate-100 rounded-lg p-1">
    <TabsTrigger value="tab1" className="text-[13px]">
      Таб 1
    </TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">
    {/* Контент */}
  </TabsContent>
</Tabs>
```

### Select (Селекторы)
```tsx
<Select>
  <SelectTrigger className="w-48 h-8 text-[13px] bg-white border-slate-200">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="1">Опция 1</SelectItem>
  </SelectContent>
</Select>
```

**Особенности:**
- Фон выпадающего списка: `white`
- Граница: `border-slate-200`
- Скругление: `rounded-lg`
- Тень: `shadow-xs`

### Table (Таблицы)
```tsx
<Table>
  <TableHeader>
    <TableRow>
      <TableHead className="text-[11px] font-medium text-slate-400">
        Заголовок
      </TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell className="text-[12px]">
        Данные
      </TableCell>
    </TableRow>
  </TableBody>
</Table>
```

**Стили заголовков:**
- Размер: `text-[11px]`
- Цвет: `text-slate-400`
- Начертание: `font-medium`
- Фон: `bg-slate-50/50` (опционально)

---

## 🎨 Визуальные эффекты

### Скругления
- `rounded-md` — небольшое (4px)
- `rounded-lg` — среднее (8px)
- `rounded-xl` — большое (12px)
- `rounded-full` — полное (для бейджей, аватаров)

### Тени
- `shadow-xs` — минимальная тень для карточек
- `shadow-sm` — стандартная тень для карточек
- `hover:shadow-sm` — появление тени при наведении

### Transitions
- `transition-all` — плавные переходы для всех свойств
- `transition-colors` — переходы только для цветов

### Hover эффекты
- Кнопки: `hover:bg-slate-100`
- Ссылки: `hover:text-slate-600`
- Карточки: `hover:shadow-sm`

---

## 📊 Графики и визуализация

### Цвета для графиков (Recharts)

**Основные:**
- Красный: `#FCA5A5`
- Оранжевый: `#FDBA74`
- Жёлтый: `#FCD34D`
- Зелёный: `#6EE7B7`

**Для осей и сетки:**
- Сетка: `#E2E8F0` (slate-200)
- Текст: `#94A3B8` (slate-400)

### Прогресс-бары
```tsx
<div className="h-1 bg-slate-100 rounded-full overflow-hidden">
  <div 
    className="h-full bg-emerald-400 rounded-full transition-all"
    style={{ width: `${percent}%` }}
  />
</div>
```

**Высота:**
- `h-1` — тонкие (4px)
- `h-2` — стандартные (8px)

---

## 🎯 Иконки

### Lucide React
Используем иконки из библиотеки `lucide-react`:

```tsx
import { ChevronRight, TrendingUp, AlertCircle } from 'lucide-react'

<TrendingUp className="w-4 h-4 text-emerald-600" />
```

**Размеры:**
- `w-3 h-3` — мелкие (12px)
- `w-4 h-4` — стандартные (16px)
- `w-5 h-5` — крупные (20px)

**Используемые иконки:**
- `ChevronRight` — навигация
- `TrendingUp` / `TrendingDown` — тренды
- `ArrowUpRight` / `ArrowDownRight` — направления
- `Sparkles` — AI-фичи
- `AlertCircle` — предупреждения
- `Lightbulb` — рекомендации

### Эмодзи
Используем эмодзи для дружелюбности UI:
- ✨ — AI-инсайты (text-[16px])
- 💡 — рекомендации (text-[16px])
- 🏆 — лучшие показатели (text-[10px])

---

## 📐 Сетка и Layout

### Контейнеры
```tsx
<div className="max-w-6xl mx-auto space-y-6">
  {/* Контент страницы */}
</div>
```

- `max-w-6xl` — максимальная ширина контента
- `mx-auto` — центрирование
- `space-y-4` / `space-y-6` — вертикальные отступы между элементами

### Flexbox
```tsx
<div className="flex items-center justify-between gap-3">
  {/* Элементы */}
</div>
```

**Часто используемые комбинации:**
- `flex items-center gap-2` — горизонтальный ряд с центрированием
- `flex items-center justify-between` — элементы по краям
- `flex flex-col gap-4` — вертикальная колонка
- `flex-1` — растяжение элемента

### Grid
```tsx
<div className="grid grid-cols-2 gap-4">
  {/* Элементы */}
</div>
```

---

## 🎪 Специфичные паттерны

### Хлебные крошки (Breadcrumbs)
```tsx
<div className="flex items-center gap-2 text-[12px] text-slate-400 mb-3">
  <Link href="/" className="hover:text-slate-600">
    Главная
  </Link>
  <ChevronRight className="w-3 h-3" />
  <span className="text-slate-600">Текущая</span>
</div>
```

### Статистика (Metrics)
```tsx
<div className="flex items-center gap-2">
  <span className="text-[11px] text-slate-400 font-medium">
    Лейбл
  </span>
  <span className="text-[13px] font-bold text-slate-900">
    Значение
  </span>
</div>
```

### Разделители
```tsx
<div className="w-px h-3 bg-slate-200" />  {/* Вертикальный */}
<div className="border-b border-slate-100" />  {/* Горизонтальный */}
```

### Цветные метки с трендами
```tsx
<span className="inline-flex items-center gap-1 text-[12px] font-medium text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
  <TrendingUp className="w-3 h-3" />
  +12%
</span>
```

### Тепловая карта (Heatmap)
Цветовое кодирование для ячеек:
```tsx
const getScoreColor = (score: number) => {
  if (score < 3.0) return 'bg-red-100 text-red-700'
  if (score < 3.5) return 'bg-orange-100 text-orange-700'
  if (score < 4.0) return 'bg-amber-50 text-amber-700'
  if (score < 4.5) return 'bg-emerald-50 text-emerald-700'
  return 'bg-emerald-100 text-emerald-700'
}
```

---

## ✅ Чек-лист для новых компонентов

При создании новых компонентов проверьте:

- [ ] Используется ли Inter с cyrillic поддержкой?
- [ ] Размеры текста из диапазона `text-[9px]` до `text-[20px]`?
- [ ] Основной текст — `text-slate-900`, вспомогательный — `text-slate-400/500`?
- [ ] Фон карточек — `bg-white`, основной фон — `bg-[#F7F8FA]`?
- [ ] Скругления — `rounded-lg` / `rounded-xl`?
- [ ] Отступы между блоками — `gap-4` / `gap-6`?
- [ ] Цветовая логика для оценок соответствует рейтинговой шкале?
- [ ] Используются иконки из `lucide-react`?
- [ ] Есть `transition-all` для интерактивных элементов?
- [ ] `hover:` эффекты добавлены для кликабельных элементов?

---

## 🚀 Примеры использования

### Карточка со статистикой
```tsx
<div className="bg-slate-50 rounded-xl p-5">
  <p className="text-[11px] text-slate-400 uppercase tracking-wider font-medium mb-2">
    Общая оценка
  </p>
  <p className="text-[48px] font-black text-slate-900 leading-none">
    4.2
  </p>
  <span className="inline-flex items-center gap-1 text-[12px] font-medium text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full mt-2">
    <TrendingUp className="w-3 h-3" />
    +0.3
  </span>
</div>
```

### Primary кнопка
```tsx
<Button className="bg-purple-600 hover:bg-purple-700 text-white">
  Создать опрос
</Button>
```

### Цветная карточка с оценкой
```tsx
<div className="bg-red-50 border border-red-200 rounded-xl p-4">
  <span className="text-[12px] font-medium text-slate-500">
    Блок опроса
  </span>
  <span className="text-[32px] font-black leading-none text-red-700">
    2.8
  </span>
  <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
    <div className="h-full bg-red-300 rounded-full" style={{width: '56%'}} />
  </div>
</div>
```

### Таблица с тепловой картой
```tsx
<Table>
  <TableHeader>
    <TableRow>
      <TableHead className="text-[11px] font-medium text-slate-400 bg-slate-50/50">
        Отдел
      </TableHead>
      <TableHead className="text-[11px] font-medium text-slate-400 text-center bg-slate-50/50">
        Оценка
      </TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell className="text-[12px] font-medium text-slate-700">
        Frontend
      </TableCell>
      <TableCell className="text-center">
        <span className="inline-flex items-center justify-center w-11 h-6 rounded-md text-[12px] font-semibold bg-emerald-100 text-emerald-700">
          4.2
        </span>
      </TableCell>
    </TableRow>
  </TableBody>
</Table>
```

---

## 📝 Примечания

1. **Консистентность:** Всегда используйте размеры и цвета из этого гайда
2. **Accessibility:** Не забывайте про контрастность текста
3. **Responsiveness:** Проверяйте на разных экранах
4. **Performance:** Избегайте излишней вложенности и дублирования стилей

---

**Версия:** 1.0  
**Последнее обновление:** 17.02.2026  
**Проект:** Nimbus HR
