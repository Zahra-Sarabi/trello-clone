# Trello Demo — Kanban Board

A Trello-like Kanban board: manage one board, lists, cards, and comments with drag & drop. Data is stored in the browser (Zustand + localStorage). No backend.

---

## How to use the project

### Prerequisites

- **Node.js** 18+
- **pnpm** (recommended; project uses `packageManager: "pnpm@9.15.0"`)

### Install

```bash
pnpm install
```

### Development

Run the dev server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The page updates as you edit.

### Build

Build for production:

```bash
pnpm run build
```

### Production

Run the production server (after `pnpm run build`):

```bash
pnpm start
```

### Lint

```bash
pnpm run lint
```

### Deploy

The app supports **standalone** output (`output: "standalone"` in `next.config.ts`), so you can deploy the `standalone` folder (e.g. Docker, Netlify, or any Node host). See `netlify.toml` and `Dockerfile` in the repo for examples.

---

# توضیحات پروژه — Trello Demo (کانبان)

این سند قابلیت‌های پیاده‌سازی‌شده و الزامات فنی اپلیکیشن دموی کانبان (شبیه Trello) را شرح می‌دهد.

---

## الزامات فنی (تکنولوژی‌ها و محل استفاده)

### تکنولوژی‌ها

- **Next.js** (الزامی) — ✅  
  - فریمورک اصلی پروژه.
  - ساختار اپ با App Router در `src/app/` (مثلاً `page.tsx`, `layout.tsx`).
  - اسکریپت‌های `next dev` و `next build` در `package.json`.

- **TypeScript** (الزامی) — ✅  
  - تمام فایل‌های سورس با پسوند `.ts` و `.tsx`.
  - تایپ‌های دامنه در `src/types/board.ts` (`Card`, `List`, `Comment`, `ListDragData`) و export از `src/types/index.ts`.
  - ثابت‌ها در `src/constants/board.ts` (`DEFAULT_BOARD_TITLE`, `PERSIST_STORAGE_KEY`).
  - پروپ‌ها و state در کامپوننت‌ها با تایپ مشخص؛ استور از `@/types` و `@/constants` استفاده می‌کند.

- **SCSS** (الزامی — فقط SCSS) — ✅  
  - استایل‌ها فقط با ماژول‌های SCSS.
  - **SCSS Variables**: رنگ‌ها، فونت‌ها و اندازه‌ها در `src/styles/_variables.scss` (مثلاً `$color-*`, `$font-size-*`, `$spacing-*`, `$radius-*`, `$breakpoint-*`).
  - **SCSS Mixins**: کدهای تکراری در `src/styles/_mixins.scss` (مثلاً `focus-ring`, `input-base`, `btn-primary`, `modal-backdrop`, `modal-dialog`, `clickable-title`, `scrollbar-horizontal`, `flex-col-gap`, `respond-to`).
  - **SCSS Partials**: فایل‌های `_variables.scss` و `_mixins.scss` به‌صورت partial در `src/styles/` سازماندهی شده‌اند و در هر ماژول با `@use '../styles/variables'` و `@use '../styles/mixins'` استفاده می‌شوند.
  - **SCSS Nesting**: ساختار منطقی با nesting برای حالت‌ها (مثلاً `&:hover`, `&.dragging`, `&.dragOver`) در تمام فایل‌های ماژول.
  - **Responsive Design**: با mixin `@include respond-to('mobile')` و breakpointهای تعریف‌شده در variables؛ در Board، ListColumn، AddListForm و سایر کامپوننت‌ها استفاده شده است.
  - فایل‌های ماژول: `Board.module.scss`, `ListColumn.module.scss`, `KanbanCard.module.scss`, `AddListForm.module.scss`, `AddCardForm.module.scss`, `CommentsModal.module.scss`, `ListActionsModal.module.scss`.
  - پکیج `sass` در `package.json`.
  - رنگ‌بندی و layout مشابه مرجع (Trello-like): پس‌زمینهٔ برد گرادیانی، کارت‌ها و لیست‌ها با سطوح تیره، آکسن بنفش/آبی.

- **State Management** (انتخاب آزاد) — ✅  
  - **Zustand**: استور مرکزی در `src/store/boardStore.ts` با `create()` و میدلور `persist`.
  - مدیریت `boardTitle`, `lists`, `cards`, `comments` و اکشن‌های مربوطه.
  - در کامپوننت‌ها با `useBoardStore()`.

- **Drag & Drop** (react-beautiful-dnd یا @dnd-kit) — ✅  
  - **@dnd-kit** استفاده شده است.
  - در `Board.tsx`: `DndContext`, `SortableContext` با `horizontalListSortingStrategy` برای لیست‌ها، `PointerSensor`, `KeyboardSensor`, `handleDragEnd`.
  - در `ListColumn.tsx`: `useSortable` با `data: { type: DRAG_TYPE_LIST }` برای درگ افقی لیست (handle: آیکون grip)، `useDroppable` و `SortableContext` با `verticalListSortingStrategy` برای کارت‌ها.
  - در `KanbanCard.tsx`: `useSortable` و `CSS.Transform`.
  - در `useCardDragEnd.ts`: هندل هر دو درگ لیست (`moveList`) و درگ کارت (`moveCard`).

- **Data Persistence** (localStorage یا IndexedDB) — ✅  
  - **localStorage** از طریق میدلور `persist` در `src/store/boardStore.ts`.
  - `createJSONStorage(() => localStorage)` و کلید ذخیره از ثابت `PERSIST_STORAGE_KEY` در `src/constants/board.ts`.
  - فیلدهای `boardTitle`, `lists`, `cards`, `comments` با `partialize` ذخیره و هنگام بارگذاری صفحه بازیابی می‌شوند.

### مدیریت داده‌ها

- **تمام داده‌ها در سمت کلاینت**  
  - هیچ درخواست به Backend یا API خارجی وجود ندارد.
  - همهٔ داده‌ها در state (Zustand) و در صورت نیاز در localStorage نگه‌داری می‌شوند.

- **بدون Backend**  
  - منطق کامل اپ در کلاینت است.
  - `boardStore` منبع واحد حقیقت برای برد، لیست‌ها، کارت‌ها و کامنت‌ها.

- **Data Persistence با localStorage**  
  - در `boardStore.ts` با `persist` و `localStorage` انجام شده است (همان‌طور که در بخش تکنولوژی‌ها توضیح داده شد).

- **State Management محلی**  
  - Zustand به‌صورت محلی در مرورگر state را نگه می‌دارد و با `persist` هم‌گام با localStorage می‌شود.

---

## الزامات معماری و کد

### ساختار پروژه Next.js

- **ساختار فولدر منطقی و قابل فهم** — ✅  
  - `src/app/`: صفحات و layout با App Router (`page.tsx`, `layout.tsx`, `error.tsx`, `loading.tsx`).
  - `src/components/`: کامپوننت‌های UI (هر کدام با فایل `.tsx` و در صورت نیاز `.module.scss`).
  - `src/store/`: state مرکزی (Zustand) در `boardStore.ts`.
  - `src/types/`: تایپ‌های دامنه (`board.ts`, `index.ts`) به‌عنوان منبع واحد برای `Card`, `List`, `Comment`.
  - `src/constants/`: ثابت‌های اپ (`board.ts`, `index.ts`) برای جلوگیری از magic strings.
  - `src/hooks/`: Custom hooks برای منطق قابل استفادهٔ مجدد.
  - `src/utils/`: توابع کمکی (`id.ts`, `date.ts`).
  - `src/styles/`: SCSS partials (variables, mixins).

- **App Router** — ✅  
  - استفاده از `src/app/layout.tsx` و `src/app/page.tsx`؛ بدون `pages/`.
  - **loading.tsx**: وضعیت بارگذاری با اسپینر و متن «Loading board…» (Next.js best practice).
  - **error.tsx**: Error Boundary با استایل ماژول SCSS و ثابت برای پیام پیش‌فرض خطا.

- **جداسازی concerns — UI از Logic** — ✅  
  - منطق درگ در hook `useCardDragEnd`.
  - منطق ویرایش اینلاین عنوان در hook `useInlineEdit` (برد، لیست، کارت).
  - منطق کلیک بیرون در hook `useClickOutside` (فرم افزودن لیست/کارت).
  - هیدراسیون فقط-کلاینت با hook `useMounted`.
  - قالب‌بندی تاریخ کامنت در `utils/date.ts` (`formatCommentDate`).

- **کامپوننت‌های قابل استفاده مجدد** — ✅  
  - `ListColumn`, `KanbanCard`, `AddListForm`, `AddCardForm`, `CommentsModal`, `ListActionsModal` با پروپ‌های مشخص و بدون وابستگی سخت به صفحهٔ خاص.

- **Custom Hooks برای منطق پیچیده** — ✅  
  - `src/hooks/useCardDragEnd.ts`: محاسبهٔ اندیس و فراخوانی `moveCard` بعد از درگ کارت؛ تشخیص درگ لیست با `DRAG_TYPE_LIST` و فراخوانی `moveList`؛ استفاده در `Board.tsx`.
  - `src/hooks/useInlineEdit.ts`: state و رفتار ویرایش اینلاین (مقدار، ذخیره با Enter/blur، لغو با Escape، پروپ‌های input و trigger برای دسترسی‌پذیری)؛ استفاده در Board، ListColumn، KanbanCard.
  - `src/hooks/useMounted.ts`: تشخیص mount برای اجتناب از hydration mismatch؛ استفاده در `Board.tsx`.
  - `src/hooks/useClickOutside.ts`: بستن فرم/منو با کلیک بیرون؛ استفاده در AddListForm، AddCardForm.

- **سرویس‌ها و utilities جداگانه** — ✅  
  - `src/utils/id.ts`: تابع `generateId` برای ساخت شناسهٔ یکتا؛ استفاده در `boardStore.ts`.
  - `src/utils/date.ts`: تابع `formatCommentDate` برای نمایش تاریخ کامنت؛ استفاده در `CommentsModal.tsx`.
  - سرویس جدا برای API وجود ندارد چون داده فقط سمت کلاینت است و store نقش لایهٔ داده را دارد.

- **API Routes برای مدیریت داده‌ها (اختیاری)** — ❌ استفاده نشده  
  - طبق الزام پروژه، داده‌ها فقط در کلاینت و با Zustand + localStorage مدیریت می‌شوند؛ نیازی به API Route نیست.

---

### اصول SOLID

- **Single Responsibility (مسئولیت واحد)** — ✅ در حد قابل قبول  
  - هر کامپوننت یک نقش اصلی دارد: `Board` (چیدمان برد و DnD)، `ListColumn` (نمایش یک لیست)، `KanbanCard` (نمایش یک کارت)، `AddListForm` / `AddCardForm` (افزودن لیست/کارت)، مودال‌ها فقط برای نمایش و تعامل مربوط به خود.

- **Open/Closed (قابل گسترش، بسته برای تغییر)** — ⚠️ نسبی  
  - افزودن لیست/کارت/کامنت بدون تغییر کد موجود از طریق استور و کامپوننت‌های فعلی ممکن است؛ برای رفتارهای کاملاً جدید (مثلاً نوع جدید کارت) ممکن است نیاز به گسترش استور یا اضافه کردن کامپوننت باشد.

- **Liskov Substitution (قابل جایگزینی)** — ✅  
  - کامپوننت‌ها با پروپ‌های تایپ‌شده (`List`, `Card`) استفاده می‌شوند؛ هر جایگزین با همان interface بدون خرابی قابل استفاده است.

- **Interface Segregation (اینترفیس‌های کوچک و متمرکز)** — ✅  
  - پروپ‌ها حداقلی و متمرکزند: مثلاً `ListColumnProps { list: ListType }`, `KanbanCardProps { card: CardType }`؛ وابستگی به تایپ‌های بزرگ مشترک فقط در استور است.

- **Dependency Inversion (وابستگی به انتزاع)** — ⚠️ نسبی  
  - کامپوننت‌ها به استور Zustand وابسته‌اند؛ در این پروژه بدون سرویس/API لایهٔ انتزاع جدا تعریف نشده است. در صورت اضافه شدن API می‌توان store را به یک interface/سرویس وابسته کرد.

---

### کیفیت کد

- **کد تمیز و قابل خواندن** — ✅  
  - توابع کوتاه، نام‌گذاری انگلیسی و معنادار، ساختار یکسان در کامپوننت‌ها.

- **نام‌گذاری واضح و معنادار** — ✅  
  - نام کامپوننت‌ها، توابع (`handleDragEnd`, `closeAndReset`, `handleSubmit`) و hooks (`useInlineEdit`, `useMounted`, `useClickOutside`) واضح هستند؛ ثابت‌ها با نام توصیفی (`DEFAULT_BOARD_TITLE`, `DRAG_TYPE_LIST`, `DND_ACTIVATION_DISTANCE`).

- **DRY (عدم تکرار کد)** — ✅  
  - الگوی ویرایش اینلاین در یک hook (`useInlineEdit`) متمرکز شده است.
  - الگوی کلیک بیرون در یک hook (`useClickOutside`) برای فرم‌ها استفاده می‌شود.
  - قالب تاریخ در `formatCommentDate`؛ ثابت‌ها در `constants/` و تایپ‌ها در `types/`.

- **کامنت‌های مناسب در جاهای پیچیده** — ✅  
  - در `useCardDragEnd`: توضیح کوتاه برای محاسبهٔ اندیس در حالت درگ روی کارت یا روی لیست خالی.

- **TypeScript برای type safety (الزامی)** — ✅  
  - همهٔ فایل‌های سورس `.ts`/`.tsx`؛ تایپ‌های دامنه در `src/types/`؛ پروپ‌های کامپوننت و state با تایپ مشخص؛ export نوع از store برای سازگاری با کد موجود.

- **Error Handling مناسب** — ✅  
  - `src/app/error.tsx`: Error Boundary با ماژول SCSS (`error.module.scss`) و ثابت برای پیام پیش‌فرض؛ در صورت خطا UI جایگزین با دکمه «تلاش مجدد» و `console.error` برای دیباگ.
  - `src/app/loading.tsx`: UI بارگذاری برای بهبود تجربهٔ کاربر (Next.js best practice).
  - برای اپ فقط-کلاینت با Zustand و localStorage، خطای parse یا rehydration توسط خود Zustand handle می‌شود.

---

## Board Management (مدیریت برد)

- **نمایش یک برد ثابت**: یک برد واحد در صفحه نمایش داده می‌شود.
- **ویرایش عنوان برد**: با کلیک روی عنوان برد (مثلاً «Demo Board») عنوان قابل ویرایش می‌شود؛ با Enter یا کلیک بیرون ذخیره و با Escape ویرایش لغو می‌شود.

---

## List Management (مدیریت لیست‌ها)

- **ایجاد لیست**: با استفاده از دکمه «Add another list» / فرم افزودن لیست، لیست جدید ساخته می‌شود.
- **حذف لیست**: از طریق منوی سه‌نقطه کنار عنوان هر لیست، گزینه «Delete list» لیست و کارت‌های داخل آن را حذف می‌کند.
- **ویرایش عنوان لیست**: با کلیک روی عنوان لیست، عنوان قابل ویرایش می‌شود (ذخیره با Enter یا blur، لغو با Escape).
- **جابه‌جایی لیست‌ها (Drag & Drop)**: با درگ از آیکون grip (۶ نقطه) کنار عنوان هر لیست، لیست‌ها به‌صورت افقی جابه‌جا می‌شوند؛ در `Board.tsx` از `SortableContext` با `horizontalListSortingStrategy` و در `ListColumn.tsx` از `useSortable` با `data: { type: DRAG_TYPE_LIST }` از `@/types` استفاده شده است.

---

## Card Management (مدیریت کارت‌ها)

- **ایجاد کارت**: در هر لیست با «Add another card» و پر کردن عنوان، کارت جدید ساخته می‌شود.
- **ویرایش عنوان کارت**: با کلیک روی عنوان کارت در کارت، عنوان قابل ویرایش می‌شود (ذخیره با Enter یا blur، لغو با Escape). در حالت ویرایش، درگ کارت غیرفعال است تا تداخلی پیش نیاید.
- **جابه‌جایی کارت‌ها بین لیست‌ها (Drag & Drop)**: کارت‌ها با درگ‌اند‌دراپ در همان لیست یا بین لیست‌های مختلف جابه‌جا می‌شوند (کتابخانهٔ `@dnd-kit`).

---

## Comments Modal (مدیریت کامنت‌ها)

- **مشاهده کامنت‌ها**: با کلیک روی «Comments (n)» روی هر کارت، مودال کامنت‌ها باز می‌شود و لیست کامنت‌های آن کارت نمایش داده می‌شود.
- **افزودن کامنت**: در همان مودال با وارد کردن متن و زدن «Add Comment»، کامنت جدید به آن کارت اضافه می‌شود.
- مودال با دکمه بستن یا کلیک بیرون بسته می‌شود.

---

## Responsive Design (طراحی واکنش‌گرا)

- **دسکتاپ**: چیدمان اصلی برای عرض‌های بزرگ به‌صورت افقی با اسکرول لیست‌ها به‌سمت راست بهینه شده است.
- **پشتیبانی پایه از موبایل**: با استفاده از `max-width: 100vw` و واحدهای نسبی، در viewportهای کوچک‌تر از overflow افقی جلوگیری شده است؛ مودال‌ها با `max-width: 90vw` و اندازه‌های محدود (مثلاً ۴۲۰px) در موبایل قابل استفاده هستند.

---

## استایل (SCSS)

- **فقط SCSS**: تمام استایل‌های کامپوننت با ماژول‌های `.module.scss` و بدون CSS خام یا کتابخانهٔ UI.
- **SCSS Variables** (`src/styles/_variables.scss`):
  - رنگ‌ها: `$color-board-bg-*`, `$color-surface`, `$color-text-*`, `$color-accent`, `$color-border-*`, `$color-hover-*` و غیره.
  - تایپوگرافی: `$font-family-base`, `$font-size-*`, `$font-weight-*`, `$line-height-*`.
  - فاصله و اندازه: `$spacing-*`, `$list-width`, `$radius-*`, `$breakpoint-*`, `$z-*`.
- **SCSS Mixins** (`src/styles/_mixins.scss`):
  - رسپانسیو: `@include respond-to('mobile' | 'sm' | 'md' | 'lg')`.
  - فرم و فوکوس: `focus-ring`, `focus-ring-accent`, `input-base`.
  - دکمه و تعامل: `button-reset`, `btn-primary`, `btn-ghost`, `btn-icon`, `clickable-title`.
  - کارت و مودال: `card-surface`, `modal-backdrop`, `modal-dialog`, `modal-header`.
  - چیدمان و اسکرول: `flex-col-gap`, `scrollbar-horizontal`.
- **SCSS Partials**: پوشهٔ `src/styles/` شامل `_variables.scss` و `_mixins.scss`؛ هر ماژول با `@use '../styles/variables' as *` و `@use '../styles/mixins' as *` آن‌ها را بارگذاری می‌کند.
- **SCSS Nesting**: استفادهٔ منطقی از nesting برای pseudo-classها و modifierها (مثلاً `&:hover`, `&.dragging`, `&.dragOver`).
- **Responsive با media queries**: در کامپوننت‌های Board، ListColumn، AddListForm و غیره با mixin `respond-to('mobile')` برای عرض‌های کوچک‌تر از `$breakpoint-md`.
- **رنگ‌بندی و layout مشابه مرجع**: گرادیان برد، سطوح تیره برای کارت/لیست، آکسن بنفش و آبی برای دکمه و فوکوس.

---

## جمع‌بندی

| قابلیت | وضعیت |
|--------|--------|
| نمایش و ویرایش عنوان برد | ✅ |
| ایجاد / حذف / ویرایش عنوان لیست | ✅ |
| جابه‌جایی لیست با DnD | ✅ |
| ایجاد کارت / جابه‌جایی کارت با DnD | ✅ |
| ویرایش عنوان کارت در UI | ✅ |
| مودال کامنت (مشاهده و افزودن) | ✅ |
| چیدمان واکنش‌گرا (دسکتاپ + پایه موبایل) | ✅ |
