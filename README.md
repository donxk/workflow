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
├── features/          # Изолированные бизнес-модули (bookings, children, clubs)
│   ├── components/    # UI-компоненты модуля
│   ├── composables/   # Реактивная логика (useClubs, useBookingForm)
│   ├── services/      # Слой работы с API (\$fetch)
│   └── types/         # Строгие TypeScript-интерфейсы и Type Guards
├── shared/            # Переиспользуемые компоненты (BaseButton, BaseInput, BaseModal), утилиты, Feature Flags
├── pages/             # Страницы приложения (catalog, clubs/[id], bookings, children, admin, profile, login, register)
└── middleware/        # Защита маршрутов (auth.ts)
server/
├── api/               # REST API эндпоинты (auth, clubs, bookings, children)
└── utils/             # Подключение Prisma Client, Zod-схемы, Rate Limiting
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
- Production URL: `https://vercel.app` *(замените на вашу ссылку после деплоя на Vercel)*

## Скриншоты интерфейса
*(Добавьте сюда скриншоты главной страницы, каталога, карточки кружка, личного кабинета и админ-панели в папку `public/screenshots/`)*

## Известные ограничения
- Онлайн-оплата и SMS-уведомления вынесены в Feature Flags (`app/shared/utils/featureFlags.ts`) и работают в демонстрационном режиме.
- Для защиты от спама на эндпоинты записи и авторизации установлено ограничение частоты запросов (Rate Limiting).



