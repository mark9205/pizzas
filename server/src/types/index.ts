// Структура папки types для хранения TypeScript типов и интерфейсов
// Этот файл является точкой экспорта для всех типов приложения

// Типы для ответов API
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
}

// Типы для пользователей
export interface User {
  id: number;
  username: string;
  email: string;
  createdAt: string;
}

export interface UserWithPassword extends User {
  password_hash: string;
}

// Входные данные для регистрации
export interface RegisterInput {
  username: string;
  email: string;
  password: string;
}

// Входные данные для входа
export interface LoginInput {
  username: string;
  password: string;
}

// Данные JWT токена
export interface JwtPayload {
  userId: number;
  username: string;
}

// Типы для HTTP запросов
import { Request } from 'express';

export interface RequestWithUser extends Request {
  user?: JwtPayload;
}
