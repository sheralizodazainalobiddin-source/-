# ⚡ БЫСТРЫЙ СТАРТ - 3 ПРОСТЫХ СПОСОБА

## 🎯 Выберите ваш способ:

---

## 1️⃣ САМЫЙ ПРОСТОЙ (Docker) - Рекомендуется! 

**Требуется только Docker**

```bash
# Распакуйте архив
tar -xzf health-tracker-app.tar.gz
cd health-tracker-app

# Создайте .env с вашим BOT_TOKEN
echo "BOT_TOKEN=ваш_токен_от_BotFather" > .env

# Запустите одной командой!
docker-compose up -d

# ✅ Готово! Приложение работает на http://localhost:3000
```

**Что это делает:**
- Автоматически запускает MongoDB
- Автоматически запускает приложение
- Всё изолировано и безопасно
- Работает одинаково на всех ОС

**Остановить:**
```bash
docker-compose down
```

---

## 2️⃣ АВТОМАТИЧЕСКАЯ УСТАНОВКА (Linux/Mac)

**Требуется: Node.js + MongoDB**

```bash
# Распакуйте и запустите скрипт
tar -xzf health-tracker-app.tar.gz
cd health-tracker-app
./deploy.sh

# Скрипт проверит всё и запустит приложение
```

**Скрипт автоматически:**
- ✅ Проверит Node.js и MongoDB
- ✅ Установит зависимости
- ✅ Настроит .env
- ✅ Запустит приложение

---

## 3️⃣ РУЧНАЯ УСТАНОВКА

**Требуется: Node.js 16+ и MongoDB**

```bash
# 1. Распакуйте
tar -xzf health-tracker-app.tar.gz
cd health-tracker-app

# 2. Установите зависимости
npm install

# 3. Настройте .env
cp .env.example .env
nano .env  # Добавьте ваш BOT_TOKEN

# 4. Запустите
npm start

# ✅ Приложение на http://localhost:3000
```

---

## 📱 НАСТРОЙКА TELEGRAM БОТА

После запуска приложения:

### 1. Получите Bot Token:
- Откройте [@BotFather](https://t.me/BotFather)
- Отправьте `/newbot`
- Следуйте инструкциям
- Скопируйте токен в `.env`

### 2. Настройте Mini App:
- В [@BotFather](https://t.me/BotFather) отправьте `/newapp`
- Выберите вашего бота
- Название: **Здоровье+**
- URL: Ваш URL (для локальной разработки используйте ngrok)

### 3. Для локального тестирования с ngrok:
```bash
# Установите ngrok
npm install -g ngrok

# Запустите туннель
ngrok http 3000

# Используйте HTTPS URL от ngrok в настройках Mini App
```

---

## 🚀 РАЗВЁРТЫВАНИЕ В ИНТЕРНЕТ

### Бесплатные варианты:

**Railway (проще всего):**
1. Зарегистрируйтесь на https://railway.app
2. New Project → Deploy from GitHub
3. Добавьте MongoDB из каталога
4. Добавьте BOT_TOKEN в переменные
5. Deploy! 

**Render:**
1. https://render.com → New Web Service
2. Connect GitHub
3. Build: `npm install`
4. Start: `npm start`
5. Добавьте переменные окружения
6. Deploy!

**Подробная инструкция:** Смотрите `DEPLOYMENT.md`

---

## ❓ ПРОБЛЕМЫ?

### Порт 3000 занят:
```bash
# Убейте процесс на порту
kill -9 $(lsof -t -i:3000)
```

### MongoDB не запускается:
```bash
# Перезапустите MongoDB
sudo systemctl restart mongod
```

### Нужна помощь:
1. Читайте `README.md` - полная документация
2. Читайте `DEPLOYMENT.md` - подробные инструкции
3. Проверьте логи сервера

---

## 📦 ЧТО В АРХИВЕ:

```
health-tracker-app/
├── server.js              # Backend сервер
├── package.json           # Зависимости
├── .env.example          # Шаблон настроек
├── public/               # Frontend
│   ├── index.html       # Интерфейс
│   └── app.js           # Логика приложения
├── Dockerfile           # Docker конфигурация
├── docker-compose.yml   # Docker Compose
├── deploy.sh            # Скрипт автоустановки
├── README.md            # Полная документация
└── DEPLOYMENT.md        # Гайд по развёртыванию
```

---

## ✅ ПРОВЕРКА РАБОТЫ

После запуска:

1. **Откройте браузер:** http://localhost:3000
2. **Вы должны увидеть:** Экран загрузки приложения
3. **Проверьте API:** http://localhost:3000/api/health
4. **Откройте бота** в Telegram и запустите Mini App

---

## 🎉 ВСЁ ГОТОВО!

**Выберите один из способов выше и следуйте инструкциям.**

**Самый простой = Способ 1 (Docker)** ⬆️

Удачи! 🚀
