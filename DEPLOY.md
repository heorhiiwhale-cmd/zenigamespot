# 🚀 Инструкция по деплою сайта

Этот сайт можно задеплоить на любой хостинг для статических сайтов.

---

## 📦 Подготовка проекта

1. **Загрузите проект на GitHub:**

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/ВАШ_USERNAME/ВАШ_РЕПОЗИТОРИЙ.git
git push -u origin main
```

---

## 🌐 Вариант 1: Vercel (Рекомендуется)

### Шаг 1: Регистрация и подключение

1. Перейдите на [vercel.com](https://vercel.com)
2. Нажмите "Sign Up" и войдите через GitHub
3. Нажмите "Add New" → "Project"
4. Выберите ваш репозиторий из списка

### Шаг 2: Настройка проекта

Vercel автоматически определит Vite. Проверьте настройки:

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

### Шаг 3: Добавление переменных окружения

В разделе "Environment Variables" добавьте:

```
VITE_SUPABASE_URL = https://qvrueyvdkphjjtorqxgw.supabase.co
VITE_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF2cnVleXZka3Boamp0b3JxeGd3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg1MTY3NjEsImV4cCI6MjA4NDA5Mjc2MX0.g_kDTLcYaR8qD32MgzEukP6jSXXOrl5Ji_TFH_Zzbqg
```

### Шаг 4: Деплой

1. Нажмите "Deploy"
2. Дождитесь завершения (2-3 минуты)
3. Получите ссылку типа `https://ваш-проект.vercel.app`

### Шаг 5: Подключение домена

1. В проекте перейдите в "Settings" → "Domains"
2. Нажмите "Add Domain"
3. Введите ваш домен (например, `yourdomain.com`)
4. Vercel покажет, какие DNS записи нужно добавить
5. Перейдите в настройки вашего домена в Bolt (или где вы его купили)
6. Добавьте DNS записи:
   - **Type:** A
   - **Name:** @
   - **Value:** `76.76.21.21` (IP Vercel)

   И:
   - **Type:** CNAME
   - **Name:** www
   - **Value:** `cname.vercel-dns.com`

7. Подождите 5-60 минут для распространения DNS
8. Готово! Ваш сайт доступен на вашем домене

---

## 🔷 Вариант 2: Netlify

### Шаг 1: Регистрация

1. Перейдите на [netlify.com](https://netlify.com)
2. Войдите через GitHub

### Шаг 2: Создание сайта

1. Нажмите "Add new site" → "Import an existing project"
2. Выберите GitHub и найдите свой репозиторий
3. Настройки:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

### Шаг 3: Переменные окружения

1. Перейдите в "Site settings" → "Environment variables"
2. Добавьте:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

### Шаг 4: Подключение домена

1. "Domain settings" → "Add custom domain"
2. Добавьте записи в DNS:
   - **Type:** A → **Value:** IP от Netlify
   - **Type:** CNAME → **Name:** www → **Value:** от Netlify

---

## 🟠 Вариант 3: Cloudflare Pages

### Шаг 1: Регистрация

1. Перейдите на [pages.cloudflare.com](https://pages.cloudflare.com)
2. Войдите через GitHub

### Шаг 2: Создание проекта

1. "Create a project" → "Connect to Git"
2. Выберите репозиторий
3. Настройки:
   - **Framework:** Vite
   - **Build command:** `npm run build`
   - **Build output:** `dist`

### Шаг 3: Переменные окружения

В разделе "Environment variables" добавьте ваши Supabase ключи

### Шаг 4: Домен

1. "Custom domains" → "Set up a custom domain"
2. Если домен на Cloudflare - подключится автоматически
3. Если нет - добавьте записи в DNS

---

## 🎯 Доступ к аналитике

Страница аналитики скрыта из публичного меню.

**Способ 1:** Добавьте в код временную кнопку:
```typescript
// В Navigation.tsx можно временно добавить:
<button onClick={() => onNavigate('analytics')}>Admin</button>
```

**Способ 2:** Создайте отдельный защищенный маршрут с паролем

**Способ 3:** Прямой доступ через URL параметры (нужна небольшая модификация кода)

---

## 📞 Поддержка

Если возникнут проблемы:
1. Проверьте, что переменные окружения добавлены правильно
2. Убедитесь, что Supabase база данных доступна
3. Проверьте логи деплоя на хостинге

**Важно:** Файл `.env` не попадет в Git благодаря `.gitignore`, поэтому переменные окружения нужно добавлять в настройках хостинга вручную!
