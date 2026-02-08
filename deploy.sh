#!/bin/bash

# 🚀 Health Tracker - Автоматическое развёртывание
# Этот скрипт автоматизирует процесс установки и запуска приложения

echo "╔═══════════════════════════════════════════════╗"
echo "║   💚 Здоровье+ Pro - Автоустановка           ║"
echo "╚═══════════════════════════════════════════════╝"
echo ""

# Проверка Node.js
echo "📦 Проверка Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js не установлен!"
    echo "Установите Node.js с https://nodejs.org/"
    exit 1
fi
echo "✅ Node.js $(node --version)"

# Проверка npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm не установлен!"
    exit 1
fi
echo "✅ npm $(npm --version)"

# Проверка MongoDB
echo ""
echo "📦 Проверка MongoDB..."
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB не найден локально"
    echo "Вы можете:"
    echo "  1. Установить MongoDB локально: https://www.mongodb.com/try/download/community"
    echo "  2. Использовать MongoDB Atlas (облачная БД): https://www.mongodb.com/cloud/atlas"
    read -p "Продолжить? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
else
    echo "✅ MongoDB установлен"
fi

# Установка зависимостей
echo ""
echo "📦 Установка зависимостей..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ Ошибка установки зависимостей"
    exit 1
fi
echo "✅ Зависимости установлены"

# Настройка .env
echo ""
echo "⚙️  Настройка окружения..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo "✅ Создан файл .env"
    echo ""
    echo "⚠️  ВАЖНО! Отредактируйте файл .env:"
    echo "  1. Откройте файл .env"
    echo "  2. Добавьте ваш BOT_TOKEN от @BotFather"
    echo "  3. Настройте MONGODB_URI (если нужно)"
    echo ""
    read -p "Нажмите Enter после настройки .env..."
else
    echo "✅ Файл .env уже существует"
fi

# Проверка конфигурации
echo ""
echo "🔍 Проверка конфигурации..."
if ! grep -q "your_bot_token_here" .env 2>/dev/null; then
    echo "✅ BOT_TOKEN настроен"
else
    echo "⚠️  BOT_TOKEN не настроен в .env"
    read -p "Ввести BOT_TOKEN сейчас? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        read -p "Введите BOT_TOKEN: " bot_token
        sed -i "s/BOT_TOKEN=.*/BOT_TOKEN=$bot_token/" .env
        echo "✅ BOT_TOKEN сохранён"
    fi
fi

# Выбор режима запуска
echo ""
echo "🚀 Выберите режим запуска:"
echo "  1. Development (с автоперезагрузкой)"
echo "  2. Production"
echo "  3. Только проверка (не запускать)"
read -p "Ваш выбор (1-3): " choice

case $choice in
    1)
        echo ""
        echo "🔥 Запуск в режиме разработки..."
        echo "Сервер будет доступен на http://localhost:3000"
        echo "Нажмите Ctrl+C для остановки"
        echo ""
        npm run dev
        ;;
    2)
        echo ""
        echo "🚀 Запуск в production режиме..."
        echo "Сервер будет доступен на http://localhost:3000"
        echo ""
        npm start
        ;;
    3)
        echo ""
        echo "✅ Проверка завершена успешно!"
        echo ""
        echo "Для запуска используйте:"
        echo "  npm run dev  - режим разработки"
        echo "  npm start    - production режим"
        ;;
    *)
        echo "❌ Неверный выбор"
        exit 1
        ;;
esac
