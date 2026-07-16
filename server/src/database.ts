// Настройка и инициализация базы данных SQLite
// Создает необходимые таблицы при запуске

import sqlite3 from 'sqlite3';

// Путь к файлу базы данных
const DB_PATH = process.env.DB_PATH || './database.sqlite';

/**
 * Класс Database для управления подключением к SQLite
 */
export class Database {
  private db: sqlite3.Database | null = null;
  private isInit: boolean = false;

  /**
   * Получение экземпляра базы данных (singleton паттерн)
   * @returns sqlite3.Database Экземпляр базы данных
   */
  getInstance(): sqlite3.Database {
    if (!this.db) {
      this.db = new sqlite3.Database(DB_PATH);
    }
    return this.db;
  }

  /**
   * Инициализация базы данных и создание таблиц
   * Выполняется один раз при запуске сервера
   */
  async initialize(): Promise<void> {
    if (this.isInit) {
      return;
    }

    const db = this.getInstance();

    // SQL запрос для создания таблицы users
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    // Выполнение запроса создания таблицы
    await new Promise<void>((resolve, reject) => {
      db.run(createTableQuery, (err) => {
        if (err) {
          console.error('Ошибка создания таблицы users:', err);
          reject(err);
        } else {
          console.log('Таблица users успешно создана или уже существует');
          resolve();
        }
      });
    });

    this.isInit = true;
  }

  /**
   * Закрытие соединения с базой данных
   */
  async close(): Promise<void> {
    if (this.db) {
      await new Promise<void>((resolve, reject) => {
        this.db!.close((err) => {
          if (err) {
            reject(err);
          } else {
            resolve();
          }
        });
      });
      this.db = null;
      this.isInit = false;
    }
  }

  /**
   * Проверка, инициализирована ли база данных
   * @returns boolean Статус инициализации
   */
  isInitialized(): boolean {
    return this.isInit;
  }
}

// Создаем единственный экземпляр базы данных
export const db = new Database();
