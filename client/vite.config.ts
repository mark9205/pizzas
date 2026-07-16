import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Конфигурация Vite для разработки и сборки React приложения
export default defineConfig({
  plugins: [react()],
  server: {
    // Порт для локальной разработки
    port: 3000,
    // Настройка прокси для перенаправления API запросов на сервер
    proxy: {
      '/api': {
        // Адрес сервера Express.js
        target: 'http://localhost:5000',
        // Разрешаем перенаправление на WebSocket
        changeOrigin: true,
        // Перезаписываем заголовки Origin для корректной работы CORS
        secure: false
      }
    }
  },
  build: {
    // Директория для вывода собранного приложения
    outDir: 'dist',
    // Адрес сервера в продакшене
    base: '/'
  }
});
