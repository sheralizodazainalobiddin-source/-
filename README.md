# 💚 Здоровье+ Pro - Telegram Mini App

> ℹ️ Отдельный документ с концептом AI-агента для бизнеса: [GULSUN_AI_ARCHITECTURE.md](./GULSUN_AI_ARCHITECTURE.md)

Профессиональное приложение для мониторинга здоровья с полноценным backend, базой данных и авторизацией через Telegram.

## 🚀 Возможности

### 📊 Мониторинг показателей здоровья
- Измерение артериального давления
- Отслеживание пульса
- Контроль уровня кислорода в крови
- Мониторинг частоты дыхания
- История всех измерений с возможностью удаления

### 🏥 База знаний о патологиях
- 12 распространённых заболеваний
- Подробное описание симптомов
- Причины возникновения
- Современные методы лечения
- Поиск по базе патологий

### 🍎 Трекер питания
- Запись приёмов пищи с временем
- Подсчёт калорий
- Дневная статистика
- История питания

### 💊 Дневник лекарств
- Учёт принимаемых препаратов
- Дозировки и время приёма
- Примечания по приёму
- История приёма лекарств

### 👤 Авторизация через Telegram
- Автоматический вход через Telegram
- Привязка данных к пользователю
- Безопасное хранение информации
- Синхронизация между устройствами

## 📋 Технологический стек

### Backend
- **Node.js** - серверная платформа
- **Express.js** - веб-фреймворк
- **MongoDB** - база данных
- **Mongoose** - ODM для MongoDB
- **Crypto** - верификация Telegram авторизации

### Frontend
- **HTML5/CSS3** - современный интерфейс
- **JavaScript (ES6+)** - логика приложения
- **Telegram WebApp API** - интеграция с Telegram
- **Responsive Design** - адаптивный дизайн

## 🛠 Установка и запуск

### Предварительные требования

1. **Node.js** (версия 16 или выше)
   ```bash
   node --version
   ```

2. **MongoDB** (локально или MongoDB Atlas)
   - Локально: https://www.mongodb.com/try/download/community
   - Atlas: https://www.mongodb.com/cloud/atlas

3. **Telegram Bot** (создайте через @BotFather)

### Шаг 1: Установка зависимостей

```bash
npm install
```

### Шаг 2: Настройка окружения

Создайте файл `.env` на основе `.env.example`:

```bash
cp .env.example .env
```

Отредактируйте `.env`:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/health-tracker
# Или для MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/health-tracker

# Telegram Bot Token
BOT_TOKEN=your_telegram_bot_token_here

# Server Port
PORT=3000

# Environment
NODE_ENV=development
```

### Шаг 3: Создание Telegram бота

1. Откройте Telegram и найдите [@BotFather](https://t.me/BotFather)
2. Отправьте команду `/newbot`
3. Следуйте инструкциям для создания бота
4. Скопируйте полученный токен в `.env`

### Шаг 4: Настройка Mini App

1. В [@BotFather](https://t.me/BotFather) отправьте `/newapp`
2. Выберите вашего бота
3. Укажите название, описание и изображение
4. Укажите URL вашего приложения (для разработки можно использовать ngrok)

### Шаг 5: Запуск сервера

**Режим разработки** (с автоперезагрузкой):
```bash
npm run dev
```

**Режим production**:
```bash
npm start
```

Сервер запустится на `http://localhost:3000`

### Шаг 6: Тестирование

Откройте вашего бота в Telegram и запустите Mini App через меню или кнопку.

## 🌐 Деплой в production

### Вариант 1: Railway

1. Зарегистрируйтесь на [Railway](https://railway.app/)
2. Создайте новый проект
3. Подключите GitHub репозиторий
4. Добавьте MongoDB сервис
5. Настройте переменные окружения
6. Railway автоматически деплоит приложение

### Вариант 2: Render

1. Зарегистрируйтесь на [Render](https://render.com/)
2. Создайте Web Service
3. Подключите GitHub репозиторий
4. Настройте переменные окружения
5. Deploy

### Вариант 3: Heroku

1. Установите [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli)
2. Войдите: `heroku login`
3. Создайте приложение: `heroku create`
4. Добавьте MongoDB: `heroku addons:create mongolab`
5. Настройте переменные: `heroku config:set BOT_TOKEN=your_token`
6. Деплой: `git push heroku main`

### Вариант 4: VPS (DigitalOcean, AWS, etc.)

1. Подключитесь к серверу через SSH
2. Установите Node.js и MongoDB
3. Склонируйте репозиторий
4. Установите зависимости: `npm install`
5. Настройте `.env`
6. Установите PM2: `npm install -g pm2`
7. Запустите: `pm2 start server.js --name health-tracker`
8. Настройте автозапуск: `pm2 startup && pm2 save`

## 📁 Структура проекта

```
health-tracker/
├── server.js           # Backend сервер
├── package.json        # Зависимости проекта
├── .env.example        # Шаблон переменных окружения
├── .env               # Переменные окружения (не коммитить!)
├── public/            # Frontend файлы
│   ├── index.html    # Главная страница
│   └── app.js        # Логика приложения
└── README.md         # Документация
```

## 🔒 Безопасность

### Важные меры безопасности:

1. **Никогда не коммитьте .env файл**
   - Добавьте `.env` в `.gitignore`
   
2. **Включите верификацию Telegram**
   - В `server.js` раскомментируйте проверку `verifyTelegramAuth`
   
3. **Используйте HTTPS**
   - Telegram требует HTTPS для Mini Apps
   - Используйте сертификаты SSL
   
4. **Валидация данных**
   - Всегда валидируйте входящие данные
   - Используйте библиотеки типа `joi` или `express-validator`

5. **Rate Limiting**
   - Добавьте ограничение запросов
   - Используйте `express-rate-limit`

## 🧪 API Endpoints

### User
- `GET /api/user/profile` - Получить профиль пользователя

### Vitals (Показатели)
- `POST /api/vitals` - Добавить измерение
- `GET /api/vitals` - Получить историю измерений
- `DELETE /api/vitals/:id` - Удалить измерение

### Meals (Питание)
- `POST /api/meals` - Добавить прием пищи
- `GET /api/meals` - Получить приемы пищи за день
- `DELETE /api/meals/:id` - Удалить прием пищи

### Medicine (Лекарства)
- `POST /api/medicines` - Добавить прием лекарства
- `GET /api/medicines` - Получить историю приема
- `DELETE /api/medicines/:id` - Удалить запись

### Statistics
- `GET /api/stats` - Получить статистику за последние 30 дней

## 🐛 Устранение неполадок

### MongoDB не подключается
```bash
# Проверьте статус MongoDB
sudo systemctl status mongodb

# Перезапустите MongoDB
sudo systemctl restart mongodb
```

### Ошибка авторизации Telegram
- Убедитесь, что BOT_TOKEN правильный
- Проверьте, что приложение доступно по HTTPS
- Включите логирование для отладки

### Приложение не загружается
- Проверьте консоль браузера (F12)
- Убедитесь, что сервер запущен
- Проверьте CORS настройки

## 📱 Настройка Telegram Mini App

1. **Кнопка в меню бота**:
   ```
   /setmenubutton
   Выберите бота
   Введите: Здоровье+
   Укажите URL приложения
   ```

2. **Inline кнопка**:
   ```javascript
   keyboard: {
     inline_keyboard: [[
       { text: 'Открыть приложение', web_app: { url: 'https://your-app.com' } }
     ]]
   }
   ```

## 🔄 Обновления и миграции

При добавлении новых полей в схемы:

1. Обновите модели в `server.js`
2. Создайте скрипт миграции (опционально)
3. Обновите API endpoints
4. Обновите frontend

## 📊 Мониторинг и логирование

Для production рекомендуется:

1. **Winston** - структурированное логирование
2. **Morgan** - логирование HTTP запросов
3. **PM2** - мониторинг процессов
4. **Sentry** - отслеживание ошибок

## 🤝 Вклад в проект

1. Fork репозитория
2. Создайте feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit изменения (`git commit -m 'Add some AmazingFeature'`)
4. Push в branch (`git push origin feature/AmazingFeature`)
5. Откройте Pull Request

## 📄 Лицензия

MIT License - используйте свободно для личных и коммерческих проектов.

## 👨‍💻 Автор

Создано для Telegram Mini Apps Contest

## 📞 Поддержка

Если у вас есть вопросы:
- Откройте Issue на GitHub
- Напишите в Telegram

## 🎉 Благодарности

- Telegram за отличную платформу Mini Apps
- MongoDB за надёжную базу данных
- Node.js и Express.js сообщество

---

**Желаем успешного запуска вашего приложения! 🚀**
