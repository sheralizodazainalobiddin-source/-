# 📱 Запуск на Android - Пошаговая инструкция

## 🎯 ЛУЧШИЙ СПОСОБ для Android: Облачное развёртывание

Так как на телефоне сложно запустить сервер локально, мы развернём приложение в облаке БЕСПЛАТНО!

---

## ⚡ СПОСОБ 1: Railway (Самый простой - 10 минут)

### Шаг 1: Подготовка файлов

1. **Скачайте архив** `health-tracker-app.tar.gz` на телефон
2. **Установите файловый менеджер** (если нет):
   - [CX File Explorer](https://play.google.com/store/apps/details?id=com.cxinventor.file.explorer)
   - или любой другой

3. **Распакуйте архив:**
   - Откройте файловый менеджер
   - Найдите `health-tracker-app.tar.gz`
   - Нажмите → Извлечь → Выберите папку

### Шаг 2: Загрузка на GitHub (через телефон)

**Вариант A: Через браузер GitHub**

1. Откройте https://github.com в браузере
2. Войдите (или зарегистрируйтесь бесплатно)
3. Нажмите "+" → "New repository"
4. Название: `health-tracker`
5. Сделайте репозиторий **Public**
6. Создайте репозиторий

7. **Загрузите файлы:**
   - Нажмите "uploading an existing file"
   - Выберите все файлы из распакованной папки:
     * server.js
     * package.json
     * .env.example
     * .gitignore
     * README.md
     * папку public (со всем содержимым)
     * Dockerfile
     * docker-compose.yml
   - Нажмите "Commit changes"

**Вариант B: Через GitHub Mobile (проще)**

1. **Установите [GitHub Mobile](https://play.google.com/store/apps/details?id=com.github.android)**
2. Войдите в аккаунт
3. Создайте новый репозиторий
4. К сожалению, через мобильное приложение нельзя загрузить файлы
5. Используйте браузер (Вариант A)

### Шаг 3: Развёртывание на Railway

1. **Откройте https://railway.app** в браузере телефона
2. Нажмите **"Start a New Project"**
3. Войдите через **GitHub** аккаунт
4. Разрешите доступ Railway к GitHub

5. **Создайте проект:**
   - Нажмите "Deploy from GitHub repo"
   - Выберите репозиторий `health-tracker`
   - Railway автоматически определит Node.js проект

6. **Добавьте MongoDB:**
   - В проекте нажмите "+ New"
   - Выберите "Database"
   - Выберите "Add MongoDB"
   - Railway создаст базу данных

7. **Настройте переменные окружения:**
   - Откройте ваш сервис (health-tracker)
   - Перейдите в "Variables"
   - Нажмите "+ New Variable"
   - Добавьте:
     * `BOT_TOKEN` = ваш_токен_от_BotFather
     * `MONGODB_URI` = скопируйте из MongoDB сервиса
     * `PORT` = 3000
     * `NODE_ENV` = production

8. **Deploy:**
   - Railway автоматически задеплоит приложение
   - Дождитесь завершения (1-2 минуты)
   - Получите ваш URL (например: `health-tracker.up.railway.app`)

✅ **Готово!** Ваше приложение работает в облаке!

---

## 🚀 СПОСОБ 2: Render (Альтернатива Railway)

### Шаг 1: Подготовка (как в Способе 1)
- Распакуйте архив
- Загрузите на GitHub

### Шаг 2: Развёртывание на Render

1. Откройте https://render.com в браузере
2. Зарегистрируйтесь через GitHub
3. Нажмите **"New +"** → **"Web Service"**
4. Подключите GitHub репозиторий
5. **Настройки:**
   - Name: `health-tracker`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
6. Выберите **Free** план
7. **Добавьте переменные:**
   - `BOT_TOKEN` = ваш_токен
   - `MONGODB_URI` = получите от MongoDB Atlas (см. ниже)
8. Нажмите **"Create Web Service"**

### Получение MongoDB (для Render):

1. Зарегистрируйтесь на https://www.mongodb.com/cloud/atlas
2. Создайте бесплатный кластер
3. Create Database User
4. Получите Connection String
5. Вставьте в `MONGODB_URI`

✅ **Готово!** Приложение работает!

---

## 📱 СПОСОБ 3: Termux (Запуск на самом телефоне)

**⚠️ Сложнее, но возможно!**

### Шаг 1: Установка Termux

1. **НЕ устанавливайте из Google Play!** (устаревшая версия)
2. Установите из [F-Droid](https://f-droid.org/):
   - Скачайте F-Droid APK
   - Установите F-Droid
   - В F-Droid найдите и установите **Termux**

### Шаг 2: Настройка Termux

Откройте Termux и выполните команды:

```bash
# Обновление пакетов
pkg update && pkg upgrade -y

# Установка необходимых пакетов
pkg install -y nodejs-lts git mongodb

# Получение доступа к хранилищу
termux-setup-storage
```

### Шаг 3: Распаковка проекта

```bash
# Перейдите в хранилище
cd ~/storage/downloads

# Найдите архив (если скачан)
ls -la

# Установите tar (если нужно)
pkg install tar

# Распакуйте
tar -xzf health-tracker-app.tar.gz
cd health-tracker-app
```

### Шаг 4: Установка и запуск

```bash
# Установка зависимостей
npm install

# Создайте .env
cp .env.example .env
nano .env
# Добавьте ваш BOT_TOKEN
# Нажмите Ctrl+X, затем Y, затем Enter

# Запуск MongoDB
mongod --fork --logpath ~/mongodb.log --dbpath ~/mongodb-data

# Запуск приложения
npm start
```

### Шаг 5: Доступ к приложению

Приложение запустится на `http://localhost:3000`

**Для доступа из интернета используйте ngrok:**

```bash
# Установка
npm install -g ngrok

# Запуск туннеля (в новой сессии Termux)
ngrok http 3000

# Используйте HTTPS URL от ngrok в Telegram боте
```

**Минусы этого способа:**
- ⚠️ Приложение работает только когда Termux открыт
- ⚠️ Потребляет батарею
- ⚠️ Нужно постоянное подключение к интернету

---

## 🎯 РЕКОМЕНДАЦИЯ

**Для Android лучше всего использовать СПОСОБ 1 (Railway):**

✅ Бесплатно  
✅ Работает 24/7  
✅ Не нужно держать телефон включенным  
✅ Автоматические обновления  
✅ Профессиональный URL  
✅ Настройка за 10 минут  

---

## 📝 КРАТКИЙ ЧЕК-ЛИСТ (Railway)

- [ ] Распакуйте архив на телефоне
- [ ] Создайте аккаунт GitHub (если нет)
- [ ] Загрузите файлы в GitHub репозиторий
- [ ] Получите Bot Token от @BotFather
- [ ] Зарегистрируйтесь на Railway.app
- [ ] Подключите GitHub к Railway
- [ ] Добавьте MongoDB в Railway
- [ ] Настройте переменные (BOT_TOKEN)
- [ ] Дождитесь деплоя
- [ ] Скопируйте URL приложения
- [ ] Настройте Mini App в @BotFather с этим URL
- [ ] Откройте бота и протестируйте!

---

## ❓ НУЖНА ПОМОЩЬ?

### Где получить Bot Token:
1. Откройте Telegram
2. Найдите @BotFather
3. Отправьте `/newbot`
4. Следуйте инструкциям
5. Скопируйте токен (выглядит как: `1234567890:ABCdefGHIjklMNOpqrsTUVwxyz`)

### Как настроить Mini App:
1. В @BotFather отправьте `/newapp`
2. Выберите вашего бота
3. Введите название: Здоровье+
4. Введите описание
5. URL: ваш Railway URL (например: `https://health-tracker.up.railway.app`)
6. Загрузите картинку (необязательно)

### Типичные ошибки:

**"Application error":**
- Проверьте, что все переменные окружения добавлены
- Проверьте логи в Railway

**"Cannot connect to MongoDB":**
- Убедитесь, что MONGODB_URI правильно скопирован
- Проверьте, что MongoDB сервис запущен

**"Bot not responding":**
- Проверьте BOT_TOKEN
- Убедитесь, что URL правильный в @BotFather
- URL должен быть HTTPS (не HTTP)

---

## 🎉 ГОТОВО!

После завершения вы сможете:
- Открыть бота в Telegram
- Запустить Mini App
- Пользоваться всеми функциями
- Приложение работает 24/7
- Доступно с любого устройства

**Удачи с развёртыванием! 🚀**

---

## 📞 Дополнительные ресурсы

- **Railway документация:** https://docs.railway.app/
- **Render документация:** https://render.com/docs
- **Telegram Mini Apps:** https://core.telegram.org/bots/webapps
- **MongoDB Atlas:** https://www.mongodb.com/docs/atlas/

---

*Если что-то не получается - опишите проблему, и я помогу!*
