import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App.tsx';

// Основной файл приложения
// Инициализирует React приложение и рендерит его в DOM

// Получаем корневой элемент из DOM
const rootElement = document.getElementById('root');

// Проверяем, что элемент существует
if (rootElement) {
  // Создаем React root и рендерим приложение
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  // Обработка ошибки если корневой элемент не найден
  console.error('Корневой элемент #root не найден в DOM');
}
