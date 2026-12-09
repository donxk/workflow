# WorkFlow — Сервис записи детей в кружки и секции

Полноценное full-stack веб-приложение на **Nuxt 4** для поиска детских кружков и секций, управления профилями детей и онлайн-записи на занятия с разделением прав доступа (Родитель / Администратор).

## Основные функции
- **Каталог кружков:** поиск по названию, фильтрация по категориям и возрасту, просмотр подробной карточки кружка (адрес, расписание, цена).
- **Авторизация и роли:** регистрация, вход/выход через защищённые HTTP-only сессии (`nuxt-auth-utils`), защита закрытых маршрутов middleware.
- **Профили детей:** добавление, редактирование и удаление профилей нескольких детей в личном кабинете (`/children`), быстрая подстановка ребёнка при записи.
- **Запись на занятия:** онлайн-форма с серверной валидацией (Zod), просмотр активных и отменённых записей (`/bookings`), отмена записи.
- **Панель администратора (`/admin`):** создание новых кружков и просмотр всех заявок пользователей.

## Технологический стек
- **Frontend:** Nuxt 4, Vue 3 (Composition API, `<script setup>`), TypeScript, Pinia, `@nuxt/image`.
- **Backend:** Nitro Server Routes (`server/api`), Zod (валидация данных), `nuxt-auth-utils` (сессии).
- **База данных:** Prisma ORM + PostgreSQL (Supabase в production / SQLite в тестах).
- **Тестирование и качество кода:** Vitest, `@vue/test-utils`, Playwright (E2E), ESLint, Prettier, `vue-tsc`, GitHub Actions CI.

## Архитектура проекта (Feature-Based)
```text
app/
├── features/          # Бизнес-модули (bookings, children, clubs)
│   ├── components/    # UI-компоненты модулей
│   ├── composables/   # Реактивная логика (useClubs, useBookings)
│   ├── services/      # Слой работы с API ($fetch)
│   └── types/         # TypeScript-интерфейсы и Type Guards
├── shared/            # Общие компоненты (BaseModal, BaseSelect) и утилиты
├── pages/             # Страницы (catalog, clubs/[id], bookings, admin, profile)
└── middleware/        # Защита маршрутов (auth.ts, admin.ts)
server/
├── api/               # REST API эндпоинты (auth, clubs, bookings, children)
└── utils/             # Prisma Client, Zod-валидация, Rate Limiting
prisma/
└── schema.prisma      # Схема моделей User, Club, Booking, Child
tests/                 # E2E-тесты Playwright
```


## Установка и локальный запуск
1. Установите зависимости:
   ```bash
   npm install
   ```
2. Скопируйте `.env.example` в `.env` и заполните переменные окружения:
   ```bash
   cp .env.example .env
   ```
3. Примените схему базы данных:
   ```bash
   npx prisma db push
   ```
4. Запустите сервер разработки:
   ```bash
   npm run dev
   ```

## Настройка `.env`
```env
DATABASE_URL="postgresql://user:password@host:5432/postgres"
NUXT_APP_SECRET="super_secret_key_at_least_32_characters_long"
NUXT_SESSION_PASSWORD="super_secret_key_at_least_32_characters_long"
```

## Запуск тестов и проверок
```bash
npm run typecheck        # Проверка типов TypeScript
npm run lint             # Проверка кодстайла ESLint
npm run test             # Unit- и интеграционные тесты (Vitest)
npx playwright test      # Сквозные E2E-тесты (Playwright)
npm run build            # Production-сборка
```

## Ссылка на опубликованный сайт
- Production URL: https://workflow-ten-wine.vercel.app/

## Скриншоты интерфейса

### Главная страница
![Главная страница](public/screenshots/home.png)

### Каталог кружков
![Каталог кружков](public/screenshots/club-detail.png)

### Карточка кружка и онлайн-запись
![Карточка кружка](public/screenshots/catalog.png)

### Личный кабинет
![Личный кабинет](public/screenshots/profile.png)

### Мои записи
![Мои записи](public/screenshots/bookings.png)


### Панель администратора
![Панель администратора](public/screenshots/admin.png)

## Известные ограничения
- Онлайн-оплата и SMS-уведомления вынесены в Feature Flags (`app/shared/utils/featureFlags.ts`) и работают в демонстрационном режиме.
- Для защиты от спама на эндпоинты записи и авторизации установлено ограничение частоты запросов (Rate Limiting).



