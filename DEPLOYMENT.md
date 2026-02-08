# 🚀 Полное руководство по развёртыванию

## Быстрый старт (3 шага)

### Вариант 1: Автоматическая установка (Linux/Mac)
```bash
# 1. Распакуйте архив
tar -xzf health-tracker-app.tar.gz
cd health-tracker-app

# 2. Запустите скрипт установки
./deploy.sh

# 3. Готово! Приложение работает на http://localhost:3000
```

### Вариант 2: Ручная установка
```bash
# 1. Распакуйте и перейдите в папку
tar -xzf health-tracker-app.tar.gz
cd health-tracker-app

# 2. Установите зависимости
npm install

# 3. Настройте .env
cp .env.example .env
nano .env  # Добавьте BOT_TOKEN

# 4. Запустите
npm start
```

### Вариант 3: Docker (рекомендуется)
```bash
# 1. Распакуйте архив
tar -xzf health-tracker-app.tar.gz
cd health-tracker-app

# 2. Создайте .env с BOT_TOKEN
echo "BOT_TOKEN=your_token_here" > .env

# 3. Запустите через Docker Compose
docker-compose up -d

# 4. Готово! Приложение + MongoDB работают автоматически
```

---

## 📋 Полное руководство

## 1. Подготовка

### Требования:
- **Node.js 16+** (для варианта без Docker)
- **MongoDB** (локально или Atlas)
- **Docker** (для варианта с Docker)
- **Telegram Bot Token**

### Получение Bot Token:
1. Откройте Telegram
2. Найдите [@BotFather](https://t.me/BotFather)
3. Отправьте `/newbot`
4. Следуйте инструкциям
5. Скопируйте полученный токен

---

## 2. Локальная установка (без Docker)

### Шаг 1: Распаковка
```bash
tar -xzf health-tracker-app.tar.gz
cd health-tracker-app
```

### Шаг 2: Установка MongoDB

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

**macOS (Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Windows:**
Скачайте с https://www.mongodb.com/try/download/community

**MongoDB Atlas (облачный):**
1. Зарегистрируйтесь на https://www.mongodb.com/cloud/atlas
2. Создайте бесплатный кластер
3. Получите connection string
4. Используйте его в `.env`

### Шаг 3: Установка зависимостей
```bash
npm install
```

### Шаг 4: Настройка .env
```bash
cp .env.example .env
nano .env  # или используйте любой редактор
```

Отредактируйте `.env`:
```env
MONGODB_URI=mongodb://localhost:27017/health-tracker
BOT_TOKEN=YOUR_TELEGRAM_BOT_TOKEN_HERE
PORT=3000
NODE_ENV=development
```

### Шаг 5: Запуск

**Режим разработки:**
```bash
npm run dev
```

**Production режим:**
```bash
npm start
```

**С PM2 (автозапуск):**
```bash
npm install -g pm2
pm2 start server.js --name health-tracker
pm2 startup
pm2 save
```

---

## 3. Развёртывание через Docker

### Преимущества Docker:
✅ Всё уже настроено (Node.js, MongoDB)
✅ Одна команда для запуска
✅ Изолированная среда
✅ Легко переносить между серверами

### Установка Docker:

**Linux:**
```bash
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER
```

**macOS/Windows:**
Установите [Docker Desktop](https://www.docker.com/products/docker-desktop)

### Запуск:
```bash
# 1. Распакуйте
tar -xzf health-tracker-app.tar.gz
cd health-tracker-app

# 2. Создайте .env
echo "BOT_TOKEN=ваш_токен" > .env

# 3. Запустите
docker-compose up -d

# Проверка статуса
docker-compose ps

# Просмотр логов
docker-compose logs -f

# Остановка
docker-compose down
```

---

## 4. Развёртывание на VPS (Production)

### 4.1 Подготовка сервера

**Подключитесь к серверу:**
```bash
ssh root@your-server-ip
```

**Обновите систему:**
```bash
apt update && apt upgrade -y
```

**Установите необходимое ПО:**
```bash
# Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt-get install -y nodejs

# MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/7.0 multiverse" | tee /etc/apt/sources.list.d/mongodb-org-7.0.list
apt-get update
apt-get install -y mongodb-org
systemctl start mongod
systemctl enable mongod

# PM2 (менеджер процессов)
npm install -g pm2

# Nginx (обратный прокси)
apt-get install -y nginx certbot python3-certbot-nginx
```

### 4.2 Загрузка приложения

**Вариант A: Через SCP**
```bash
# На вашем компьютере:
scp health-tracker-app.tar.gz root@your-server-ip:/root/

# На сервере:
cd /root
tar -xzf health-tracker-app.tar.gz
cd health-tracker-app
```

**Вариант B: Через Git**
```bash
# На сервере:
cd /var/www
git clone https://your-repo.git health-tracker
cd health-tracker
```

### 4.3 Настройка приложения
```bash
npm install --production
cp .env.example .env
nano .env
```

### 4.4 Запуск с PM2
```bash
pm2 start server.js --name health-tracker
pm2 startup
pm2 save
```

### 4.5 Настройка Nginx

Создайте конфигурацию:
```bash
nano /etc/nginx/sites-available/health-tracker
```

Содержимое:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

Активируйте:
```bash
ln -s /etc/nginx/sites-available/health-tracker /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

### 4.6 SSL сертификат (HTTPS)
```bash
certbot --nginx -d your-domain.com
```

---

## 5. Облачные платформы

### 5.1 Railway (самый простой)

1. **Зарегистрируйтесь:** https://railway.app/
2. **Создайте проект:** New Project → Deploy from GitHub
3. **Добавьте MongoDB:** Add → Database → MongoDB
4. **Настройте переменные:**
   - `BOT_TOKEN`: ваш токен
   - `MONGODB_URI`: автоматически из MongoDB сервиса
5. **Deploy!**

### 5.2 Render

1. **Зарегистрируйтесь:** https://render.com/
2. **New Web Service** → Connect GitHub
3. **Настройте:**
   - Build Command: `npm install`
   - Start Command: `npm start`
4. **Добавьте переменные окружения**
5. **Deploy**

### 5.3 Heroku

```bash
# Установите Heroku CLI
curl https://cli-assets.heroku.com/install.sh | sh

# Войдите
heroku login

# Создайте приложение
heroku create health-tracker-app

# Добавьте MongoDB
heroku addons:create mongolab

# Настройте переменные
heroku config:set BOT_TOKEN=your_token

# Deploy
git init
git add .
git commit -m "Initial commit"
git push heroku main
```

### 5.4 DigitalOcean App Platform

1. **Создайте аккаунт:** https://www.digitalocean.com/
2. **Apps → Create App**
3. **Connect GitHub**
4. **Добавьте MongoDB Database**
5. **Configure environment variables**
6. **Deploy**

---

## 6. Настройка Telegram Mini App

### Шаг 1: Настройка URL в боте

После развёртывания у вас будет URL (например: `https://your-app.com`)

В [@BotFather](https://t.me/BotFather):

**Вариант A: Кнопка в меню**
```
/setmenubutton
Выберите вашего бота
Введите текст: Открыть приложение
Введите URL: https://your-app.com
```

**Вариант B: Web App в команде**
```
/newapp
Выберите вашего бота
Название: Здоровье+
Описание: Мониторинг здоровья
URL: https://your-app.com
Загрузите иконку (640x360 px)
```

### Шаг 2: Тестирование

1. Откройте вашего бота в Telegram
2. Нажмите на кнопку меню или команду
3. Приложение должно открыться!

---

## 7. Мониторинг и обслуживание

### Просмотр логов:

**PM2:**
```bash
pm2 logs health-tracker
pm2 logs health-tracker --lines 100
```

**Docker:**
```bash
docker-compose logs -f app
docker-compose logs -f mongodb
```

### Обновление приложения:

**Без Docker:**
```bash
cd health-tracker-app
git pull  # если используете Git
npm install
pm2 restart health-tracker
```

**С Docker:**
```bash
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

### Резервное копирование MongoDB:

```bash
# Создание backup
mongodump --out /backup/$(date +%Y%m%d)

# Восстановление
mongorestore /backup/20240207
```

---

## 8. Устранение неполадок

### Проблема: Не запускается сервер

**Проверьте порт:**
```bash
netstat -tulpn | grep 3000
# или
lsof -i :3000
```

**Освободите порт:**
```bash
kill -9 $(lsof -t -i:3000)
```

### Проблема: MongoDB не подключается

**Проверьте статус:**
```bash
systemctl status mongod
```

**Перезапустите:**
```bash
systemctl restart mongod
```

**Проверьте логи:**
```bash
tail -f /var/log/mongodb/mongod.log
```

### Проблема: Telegram авторизация не работает

1. Убедитесь, что приложение доступно по HTTPS
2. Проверьте BOT_TOKEN в .env
3. Убедитесь, что URL правильно настроен в @BotFather
4. Проверьте логи сервера

### Проблема: 502 Bad Gateway (Nginx)

```bash
# Проверьте, работает ли приложение
pm2 status

# Перезапустите Nginx
systemctl restart nginx

# Проверьте конфигурацию
nginx -t
```

---

## 9. Безопасность

### Обязательно:

1. **Смените пароли MongoDB** в docker-compose.yml
2. **Настройте firewall:**
   ```bash
   ufw allow 22    # SSH
   ufw allow 80    # HTTP
   ufw allow 443   # HTTPS
   ufw enable
   ```
3. **Регулярно обновляйте:**
   ```bash
   apt update && apt upgrade
   npm update
   ```
4. **Включите rate limiting** в коде
5. **Используйте HTTPS** обязательно

---

## 10. Полезные команды

### PM2:
```bash
pm2 list                    # Список процессов
pm2 restart health-tracker  # Перезапуск
pm2 stop health-tracker     # Остановка
pm2 delete health-tracker   # Удаление
pm2 monit                   # Мониторинг
```

### Docker:
```bash
docker-compose up -d        # Запуск
docker-compose down         # Остановка
docker-compose restart      # Перезапуск
docker-compose logs -f      # Логи
docker-compose ps           # Статус
```

### MongoDB:
```bash
mongo                       # Консоль MongoDB
use health-tracker          # Выбор БД
db.users.find()            # Просмотр пользователей
db.vitals.count()          # Количество записей
```

---

## 🎉 Готово!

Если всё настроено правильно, ваше приложение работает и доступно пользователям Telegram!

**Нужна помощь?** Откройте Issue или напишите в поддержку.

**Успешного запуска! 🚀**
