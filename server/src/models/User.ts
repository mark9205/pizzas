// Модель пользователя для работы с данными в SQLite
// Содержит методы для создания, поиска и управления пользователями

import sqlite3 from 'sqlite3';
import { User, RegisterInput, UserWithPassword } from '../types';
import bcrypt from 'bcrypt';

// Конфигурация bcrypt для хеширования паролей
const SALT_ROUNDS = 10;

/**
 * Класс User Model для работы с пользователями в базе данных
 */
export class UserModel {
  private db: sqlite3.Database;

  /**
   * Конструктор модели
   * @param db Экземпляр базы данных SQLite
   */
  constructor(db: sqlite3.Database) {
    this.db = db;
  }

  /**
   * Создание нового пользователя
   * Хеширует пароль перед сохранением в базу данных
   * @param userData Данные для регистрации пользователя
   * @returns Promise<User> Созданный пользователь
   */
  async create(userData: RegisterInput): Promise<User> {
    const hashedPassword = await bcrypt.hash(userData.password, SALT_ROUNDS);

    const insertQuery = `
      INSERT INTO users (username, email, password_hash, created_at)
      VALUES (?, ?, ?, CURRENT_TIMESTAMP)
    `;

    const user = await new Promise<User>((resolve, reject) => {
      this.db.run(
        insertQuery,
        [userData.username, userData.email, hashedPassword],
        function(err) {
          if (err) {
            reject(err);
            return;
          }
          resolve({
            id: (this as any).lastID,
            username: userData.username,
            email: userData.email,
            createdAt: new Date().toISOString()
          });
        }
      );
    });

    return user;
  }

  /**
   * Поиск пользователя по имени
   * @param username Имя пользователя для поиска
   * @returns Promise<User | null> Найденный пользователь или null
   */
  async findByUsername(username: string): Promise<User | null> {
    return new Promise<User | null>((resolve, reject) => {
      const selectQuery = `SELECT * FROM users WHERE username = ?`;
      
      this.db.get(selectQuery, [username], (err, row) => {
        if (err) {
          reject(err);
          return;
        }
        
        if (!row) {
          resolve(null);
          return;
        }

        resolve({
          id: (row as any).id,
          username: (row as any).username,
          email: (row as any).email,
          createdAt: (row as any).created_at
        });
      });
    });
  }

  /**
   * Поиск пользователя по имени для аутентификации
   * Возвращает пользователя с хешем пароля для проверки
   * @param username Имя пользователя
   * @returns Promise<any | null> Данные пользователя с паролем или null
   */
  async findUserByUsernameWithPassword(username: string): Promise<UserWithPassword | null> {
    return new Promise<UserWithPassword | null>((resolve, reject) => {
      const selectQuery = `SELECT * FROM users WHERE username = ?`;
      
      this.db.get(selectQuery, [username], (err, row) => {
        if (err) {
          reject(err);
          return;
        }
        if (!row) {
          resolve(null);
          return;
        }
        resolve({
          id: (row as any).id,
          username: (row as any).username,
          email: (row as any).email,
          createdAt: (row as any).created_at,
          password_hash: (row as any).password_hash
        });
      });
    });
  }

  /**
   * Поиск пользователя по ID
   * @param userId ID пользователя для поиска
   * @returns Promise<User | null> Найденный пользователь или null
   */
  async findById(userId: number): Promise<User | null> {
    return new Promise<User | null>((resolve, reject) => {
      const selectQuery = `SELECT * FROM users WHERE id = ?`;
      
      this.db.get(selectQuery, [userId], (err, row) => {
        if (err) {
          reject(err);
          return;
        }
        
        if (!row) {
          resolve(null);
          return;
        }

        resolve({
          id: (row as any).id,
          username: (row as any).username,
          email: (row as any).email,
          createdAt: (row as any).created_at
        });
      });
    });
  }

  /**
   * Проверка пароля пользователя
   * Сравнивает введенный пароль с хешем в базе данных
   * @param inputPassword Введенный пароль
   * @param hashedPassword Хеш пароля из базы данных
   * @returns Promise<boolean> Результат проверки
   */
  async verifyPassword(inputPassword: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(inputPassword, hashedPassword);
  }

  /**
   * Поиск пользователя по ID для аутентификации
   * Возвращает пользователя с хешем пароля для проверки
   * @param userId ID пользователя
   * @returns Promise<User | null> Данные пользователя с паролем
   */
  async findUserByIdWithPassword(userId: number): Promise<UserWithPassword | null> {
    return new Promise<UserWithPassword | null>((resolve, reject) => {
      const selectQuery = `SELECT * FROM users WHERE id = ?`;
      
      this.db.get(selectQuery, [userId], (err, row) => {
        if (err) {
          reject(err);
          return;
        }
        if (!row) {
          resolve(null);
          return;
        }
        resolve({
          id: (row as any).id,
          username: (row as any).username,
          email: (row as any).email,
          createdAt: (row as any).created_at,
          password_hash: (row as any).password_hash
        });
      });
    });
  }
}