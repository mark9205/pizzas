// Точка входа в серверное приложение
// Настраивает Express.js сервер, подключение к БД и маршруты

import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { db } from './database';
import authRoutes from './routes/auth';

// Создаем экземпляр Express.js приложения
const app = express();
const PORT = process.env.PORT || 5000;

// Настройка middleware для обработки CORS
// В продакшене следует указать конкретный URL фронтенда вместо '*'
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));

// Парсинг тела запроса в формате JSON
app.use(bodyParser.json());

// Парсинг URL-кодированных данных
app.use(bodyParser.urlencoded({ extended: true }));

// Мидлвар для проверки статуса сервера
app.get('/api/health', (_req, res) => {
  res.json({ 
    success: true, 
    message: 'Сервер работает корректно',
    timestamp: new Date().toISOString()
  });
});

// Настройка маршрутов для API
// Все роуты авторизации начинаются с /api/auth
app.use('/api/auth', authRoutes);

/**
 * Функция инициализации сервера
 * 1. Подключается к базе данных SQLite
 * 2. Инициализирует необходимые таблицы
 * 3. Запускает сервер на указанном порту
 */
const startServer = async () => {
  try {
    // Инициализируем базу данных (создаем таблицы если их нет)
    await db.initialize();
    console.log('✅ База данных SQLite успешно инициализирована');

    // Запускаем сервер на порту
    const server = app.listen(PORT, () => {
      console.log(`🚀 Сервер запущен на порту ${PORT}`);
      console.log(`🌍 Клиент должен быть доступен по адресу: http://localhost:3000`);
      console.log(`📝 API доступно по адресу: http://localhost:${PORT}/api`);
    });

    // Обработка ошибок сервера
    server.on('error', (err) => {
      console.error('❌ Ошибка при запуске сервера:', err);
      process.exit(1);
    });

  } catch (err) {
    console.error('❌ Ошибка инициализации базы данных:', err);
    process.exit(1);
  }
};

// Запускаем сервер
startServer();
