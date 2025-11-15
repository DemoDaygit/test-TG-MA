# 💝 Telegram Donation Mini App

Полнофункциональное мобильное приложение для приема донатов в Telegram через Telegram Stars. Приложение работает прямо внутри Telegram как Mini App с красивым интерфейсом и полной поддержкой платежей.

## 🎯 Основные возможности

- **Telegram Mini App интеграция** - приложение работает прямо в Telegram
- **Приём донатов через Telegram Stars** - встроенная валюта Telegram для платежей
- **Красивый UI** - адаптивный дизайн оптимизированный для мобильных устройств
- **Статистика донатов** - отслеживание суммы и количества донатов пользователя
- **Админ-панель** - просмотр всех донатов (для администраторов)
- **Безопасность** - OAuth аутентификация через Manus
- **Haptic feedback** - вибрация при взаимодействии с приложением

## 🏗️ Архитектура

### Технологический стек

| Компонент | Технология |
|-----------|-----------|
| **Frontend** | React 19 + TypeScript + Tailwind CSS 4 |
| **Backend** | Express.js + tRPC 11 |
| **Database** | MySQL / TiDB |
| **Auth** | Manus OAuth |
| **Payments** | Telegram Stars API |
| **SDK** | Telegram WebApp SDK |

### Структура проекта

```
test-TG-MA/
├── client/                          # Frontend приложение
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx            # Главная страница с донатами
│   │   │   ├── NotFound.tsx        # 404 страница
│   │   │   └── ComponentShowcase.tsx
│   │   ├── components/
│   │   │   ├── DonationModal.tsx   # Модальное окно для донатов
│   │   │   ├── DashboardLayout.tsx # Макет админ-панели
│   │   │   └── ui/                # shadcn/ui компоненты
│   │   ├── lib/
│   │   │   ├── telegram.ts        # Telegram WebApp SDK интеграция
│   │   │   └── trpc.ts            # tRPC клиент
│   │   ├── App.tsx                # Главный компонент приложения
│   │   ├── main.tsx               # Точка входа
│   │   └── index.css              # Глобальные стили
│   ├── index.html                 # HTML с Telegram SDK
│   └── public/                    # Статические файлы
│
├── server/                         # Backend приложение
│   ├── routers.ts                 # tRPC процедуры (API endpoints)
│   ├── db.ts                      # Функции работы с БД
│   ├── _core/
│   │   ├── index.ts              # Точка входа сервера
│   │   ├── context.ts            # tRPC контекст
│   │   ├── trpc.ts               # tRPC конфигурация
│   │   ├── env.ts                # Переменные окружения
│   │   ├── cookies.ts            # Работа с cookies
│   │   ├── llm.ts                # LLM интеграция
│   │   └── ...
│   └── storage.ts                # S3 хранилище
│
├── drizzle/                       # Миграции БД
│   ├── schema.ts                 # Схема БД (users, donations)
│   ├── 0001_rapid_the_fury.sql  # Миграция для таблицы donations
│   └── migrations/
│
├── shared/                        # Общий код
│   └── const.ts                  # Константы приложения
│
├── TELEGRAM_MINI_APP_SETUP.md    # Гайд по настройке Mini App
├── README.md                      # Этот файл
├── todo.md                        # Список задач
├── package.json                   # Зависимости
├── drizzle.config.ts             # Конфигурация Drizzle ORM
├── tsconfig.json                 # TypeScript конфигурация
└── vite.config.ts                # Vite конфигурация
```

## 🚀 Быстрый старт

### Предварительные требования

- Node.js 18+ и pnpm
- MySQL/TiDB база данных
- Telegram аккаунт
- GitHub аккаунт (для деплоя)

### Локальная разработка

1. **Клонируйте репозиторий**
```bash
git clone https://github.com/DemoDaygit/test-TG-MA.git
cd test-TG-MA
```

2. **Установите зависимости**
```bash
pnpm install
```

3. **Настройте переменные окружения**

Создайте файл `.env.local` (или используйте существующие переменные окружения):
```env
DATABASE_URL=mysql://user:password@localhost:3306/telegram_donations
JWT_SECRET=your-secret-key
VITE_APP_ID=your-app-id
VITE_APP_TITLE=Telegram Donation Mini App
```

4. **Примените миграции БД**
```bash
pnpm db:push
```

5. **Запустите dev сервер**
```bash
pnpm dev
```

Приложение будет доступно по адресу `http://localhost:3000`

## 📱 Как работает приложение

### Пользовательский поток

1. **Открытие Mini App** - пользователь открывает бота в Telegram и нажимает кнопку "Открыть приложение"
2. **Аутентификация** - приложение получает данные пользователя из Telegram
3. **Просмотр статистики** - пользователь видит свою статистику донатов
4. **Выбор суммы** - пользователь выбирает готовую сумму (1, 5, 10, 50, 100 Stars) или вводит свою
5. **Ввод сообщения** - опционально добавляет сообщение поддержки
6. **Подтверждение платежа** - нажимает кнопку "Donate"
7. **Обработка платежа** - Telegram обрабатывает платеж через Telegram Stars
8. **Сохранение в БД** - информация о донате сохраняется в базе данных
9. **Спасибо** - пользователь видит сообщение благодарности

### Техническая архитектура

```
┌─────────────────┐
│   Telegram      │
│   User          │
└────────┬────────┘
         │
         │ Открывает Mini App
         ▼
┌─────────────────────────────────────┐
│  React Frontend (Telegram WebApp)    │
│  ├─ Home.tsx (главная страница)     │
│  ├─ DonationModal.tsx (форма)       │
│  └─ telegram.ts (SDK интеграция)    │
└────────┬────────────────────────────┘
         │
         │ tRPC запросы
         ▼
┌─────────────────────────────────────┐
│  Express Backend (tRPC)              │
│  ├─ routers.ts (API endpoints)      │
│  ├─ db.ts (БД запросы)              │
│  └─ OAuth аутентификация           │
└────────┬────────────────────────────┘
         │
         │ SQL запросы
         ▼
┌─────────────────────────────────────┐
│  MySQL/TiDB Database                │
│  ├─ users (пользователи)            │
│  └─ donations (донаты)              │
└─────────────────────────────────────┘
```

## 💾 База данных

### Таблица users
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  openId VARCHAR(64) UNIQUE NOT NULL,
  name TEXT,
  email VARCHAR(320),
  loginMethod VARCHAR(64),
  role ENUM('user', 'admin') DEFAULT 'user',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  lastSignedIn TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Таблица donations
```sql
CREATE TABLE donations (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT NOT NULL REFERENCES users(id),
  amount INT NOT NULL,
  telegramPaymentChargeId VARCHAR(255) UNIQUE NOT NULL,
  status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
  message TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 🔌 API (tRPC процедуры)

### Аутентификация
```typescript
// Получить текущего пользователя
GET /api/trpc/auth.me

// Выход
POST /api/trpc/auth.logout
```

### Донаты
```typescript
// Создать новый донат
POST /api/trpc/donations.create
{
  amount: number,
  telegramPaymentChargeId: string,
  message?: string
}

// Получить статистику донатов пользователя
GET /api/trpc/donations.getStats

// Получить все донаты (только для админов)
GET /api/trpc/donations.getAll?limit=50&offset=0
```

## 📦 Деплой на Vercel

### Шаг 1: Подготовка репозитория

Убедитесь, что все изменения закоммичены и запушены в GitHub:
```bash
git add -A
git commit -m "Ready for deployment"
git push origin main
```

### Шаг 2: Создание Vercel проекта

1. Перейдите на [vercel.com](https://vercel.com)
2. Нажмите "New Project"
3. Импортируйте репозиторий `test-TG-MA`
4. Выберите "Other" как framework (или оставьте пусто)

### Шаг 3: Настройка переменных окружения

В Vercel Dashboard перейдите в Settings → Environment Variables и добавьте:

```
DATABASE_URL=mysql://user:password@host:3306/database
JWT_SECRET=your-secret-key-here
VITE_APP_ID=your-app-id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://oauth.manus.im
VITE_APP_TITLE=Telegram Donation Mini App
VITE_APP_LOGO=https://your-domain.com/logo.png
OWNER_NAME=Your Name
OWNER_OPEN_ID=your-open-id
```

### Шаг 4: Деплой

1. Нажмите "Deploy"
2. Vercel автоматически соберет и развернет приложение
3. После завершения вы получите URL вида `https://test-tg-ma.vercel.app`

### Шаг 5: Обновление Mini App URL в Telegram

1. Откройте @BotFather в Telegram
2. Выберите ваш бот
3. Перейдите в Bot Settings → Menu Button → Configure menu button
4. Установите URL: `https://test-tg-ma.vercel.app`

## 📦 Деплой на Railway

### Шаг 1: Подготовка

1. Перейдите на [railway.app](https://railway.app)
2. Нажмите "New Project"
3. Выберите "Deploy from GitHub repo"
4. Авторизуйтесь и выберите репозиторий `test-TG-MA`

### Шаг 2: Добавление MySQL

1. В Railway Dashboard нажмите "Add Service"
2. Выберите "MySQL"
3. Railway автоматически создаст базу данных

### Шаг 3: Настройка переменных окружения

Railway автоматически создаст `DATABASE_URL`. Добавьте остальные переменные:

```
JWT_SECRET=your-secret-key
VITE_APP_ID=your-app-id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://oauth.manus.im
VITE_APP_TITLE=Telegram Donation Mini App
```

### Шаг 4: Деплой

Railway автоматически развернет приложение при каждом push в main ветку.

## 🔐 Безопасность

### Аутентификация

Приложение использует Manus OAuth для безопасной аутентификации:
- Все пользователи должны быть авторизованы через Telegram
- JWT токены хранятся в secure cookies
- Данные пользователя валидируются на сервере

### Платежи

- Все платежи обрабатываются через официальный Telegram Bot API
- Используется Telegram Stars для безопасных платежей
- Платежи не требуют ввода личных данных пользователя

### Защита данных

- Все данные передаются по HTTPS
- Пароли и токены никогда не логируются
- Используется CORS для защиты от cross-origin атак

## 🧪 Тестирование

### Локальное тестирование

1. Запустите dev сервер: `pnpm dev`
2. Откройте `http://localhost:3000` в браузере
3. Нажмите "Make a Donation"
4. Выберите сумму и нажмите "Donate"
5. Проверьте БД - запись должна появиться в таблице `donations`

### Тестирование в Telegram

1. Создайте тестового бота через @BotFather
2. Установите Mini App URL на ваш dev сервер (используя ngrok для HTTPS)
3. Откройте бота в Telegram
4. Нажмите кнопку Menu Button
5. Тестируйте полный поток донатов

## 📚 Документация

- **[TELEGRAM_MINI_APP_SETUP.md](./TELEGRAM_MINI_APP_SETUP.md)** - Подробный гайд по настройке Mini App
- **[Telegram Mini Apps Docs](https://core.telegram.org/bots/webapps)** - Официальная документация Telegram
- **[Telegram Payments API](https://core.telegram.org/bots/payments-stars)** - Документация по платежам

## 🛠️ Разработка

### Добавление новой функции

1. **Обновите БД схему** (если нужно):
```typescript
// drizzle/schema.ts
export const newTable = mysqlTable("new_table", {
  id: int("id").autoincrement().primaryKey(),
  // ... поля
});
```

2. **Примените миграцию**:
```bash
pnpm db:push
```

3. **Добавьте функции БД** (если нужно):
```typescript
// server/db.ts
export async function getNewData() {
  const db = await getDb();
  return db.select().from(newTable);
}
```

4. **Создайте tRPC процедуру**:
```typescript
// server/routers.ts
newFeature: router({
  getData: publicProcedure.query(async () => {
    return getNewData();
  }),
})
```

5. **Используйте в UI**:
```typescript
// client/src/pages/NewPage.tsx
const { data } = trpc.newFeature.getData.useQuery();
```

### Команды разработки

```bash
# Запуск dev сервера
pnpm dev

# Сборка для production
pnpm build

# Запуск production сервера
pnpm start

# Проверка типов TypeScript
pnpm type-check

# Миграции БД
pnpm db:push      # Применить миграции
pnpm db:generate  # Сгенерировать миграции
pnpm db:studio    # Открыть Drizzle Studio

# Линтинг
pnpm lint
```

## 🐛 Решение проблем

### Проблема: "Database connection failed"
**Решение**: Проверьте переменную `DATABASE_URL`. Убедитесь, что:
- Хост и порт верны
- Пользователь и пароль верны
- База данных существует
- Сервер БД доступен

### Проблема: "Mini App не загружается в Telegram"
**Решение**:
- Проверьте, что URL использует HTTPS
- Убедитесь, что URL зарегистрирован в @BotFather
- Проверьте консоль браузера на ошибки

### Проблема: "Платежи не работают"
**Решение**:
- Убедитесь, что бот создан через @BotFather
- Проверьте, что у вас есть доступ к Telegram Bot API
- Проверьте логи сервера на ошибки

## 📞 Поддержка

Если у вас возникли проблемы:

1. Проверьте [Telegram Mini Apps документацию](https://core.telegram.org/bots/webapps)
2. Посмотрите логи сервера: `pnpm dev`
3. Проверьте консоль браузера (F12)
4. Откройте issue на GitHub

## 📄 Лицензия

Этот проект предоставляется как-есть для образовательного и коммерческого использования.

## 🎉 Готово!

Ваше Telegram Mini App готово к использованию! Следуйте инструкциям выше для деплоя и начните принимать донаты прямо в Telegram.

---

**Создано с ❤️ для Telegram сообщества**
