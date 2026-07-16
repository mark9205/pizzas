// Маршруты для системы авторизации
// Реализует регистрацию, вход и проверку токенов

import { Router, Request, Response, NextFunction } from 'express';
import { db } from '../database';
import { UserModel } from '../models/User';
import jwt from 'jsonwebtoken';
import { ApiResponse, RegisterInput, LoginInput, JwtPayload, RequestWithUser, UserWithPassword } from '../types';

const router = Router();
const userModel = new UserModel(db.getInstance());

// Секретный ключ для JWT токенов (в продакшене использовать переменные окружения)
const JWT_SECRET: string = (process.env.JWT_SECRET as string) || 'your-secret-key-change-in-production-12345';
const JWT_EXPIRATION: jwt.SignOptions['expiresIn'] = (process.env.JWT_EXPIRATION as jwt.SignOptions['expiresIn']) || '24h';

/**
 * Обработчик ошибок для асинхронных роутов
 * @param fn Асинхронная функция-обработчик
 * @returns Обработчик Express.js с обработкой ошибок
 */
const asyncHandler = (fn: (req: Request, res: Response, next: NextFunction) => Promise<any>) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

/**
 * Мидлвар для проверки JWT токена
 * Извлекает токен из заголовка Authorization и проверяет его валидность
 */
const authenticateToken = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  // Если токен отсутствует, возвращаем ошибку 401
  if (!token) {
    res.status(401).json({ success: false, message: 'Токен аутентификации отсутствует' });
    return;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    
    (req as RequestWithUser).user = decoded;
    next();
  } catch (err) {
    res.status(403).json({ success: false, message: 'Невалидный или истекший токен' });
    return;
  }
});

/**
 * POST /api/auth/register - Регистрация нового пользователя
 * @body.username Имя пользователя (обязательное)
 * @body.email Электронная почта (обязательное)
 * @body.password Пароль (обязательное)
 * @returns ApiResponse с данными созданного пользователя
 */
router.post(
  '/register',
  asyncHandler(async (req: Request<{}, {}, RegisterInput>, res: Response<ApiResponse<any>>) => {
    const { username, email, password } = req.body;

    // Валидация входных данных
    if (!username || !email || !password) {
      res.status(400).json({
        success: false,
        message: 'Отсутствуют обязательные поля: username, email или password'
      });
      return;
    }

    // Проверяем, не занят ли уже username
    const existingUser = await userModel.findByUsername(username);
    if (existingUser) {
      res.status(409).json({
        success: false,
        message: 'Пользователь с таким именем уже существует'
      });
      return;
    }

    // Создаем нового пользователя
    const newUser = await userModel.create({
      username,
      email,
      password
    });

    res.status(201).json({
      success: true,
      message: 'Пользователь успешно зарегистрирован',
      data: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        createdAt: newUser.createdAt
      }
    });
  })
);

/**
 * POST /api/auth/login - Вход пользователя в систему
 * @body.username Имя пользователя
 * @body.password Пароль
 * @returns ApiResponse с JWT токеном
 */
router.post(
  '/login',
  asyncHandler(async (req: Request<{}, {}, LoginInput>, res: Response<ApiResponse<any>>) => {
    const { username, password } = req.body;

    // Валидация входных данных
    if (!username || !password) {
      res.status(400).json({
        success: false,
        message: 'Отсутствуют обязательные поля: username или password'
      });
      return;
    }

    // Ищем пользователя по имени с хешем пароля
    const userWithPassword = await userModel.findUserByUsernameWithPassword(username) as UserWithPassword;
    if (!userWithPassword) {
      res.status(401).json({
        success: false,
        message: 'Неверное имя пользователя или пароль'
      });
      return;
    }

    // Проверяем пароль
    const isPasswordValid = await userModel.verifyPassword(
      password,
      userWithPassword.password_hash
    );

    if (!isPasswordValid) {
      res.status(401).json({
        success: false,
        message: 'Неверное имя пользователя или пароль'
      });
      return;
    }

    // Генерируем JWT токен
    const payload = { userId: userWithPassword.id, username: userWithPassword.username };
    const secret: string = JWT_SECRET;
    const options: jwt.SignOptions = { expiresIn: JWT_EXPIRATION };
    const token = jwt.sign(payload as object, secret, options) as string;

    res.json({
      success: true,
      message: 'Успешный вход в систему',
      data: {
        token,
        user: {
          id: userWithPassword.id,
          username: userWithPassword.username,
          email: userWithPassword.email
        }
      }
    });
  })
);

/**
 * GET /api/auth/me - Получение данных текущего пользователя
 * Требует валидный JWT токен
 * @returns ApiResponse с данными текущего пользователя
 */
router.get(
  '/me',
  authenticateToken,
  asyncHandler(async (req: Request, res: Response<ApiResponse<any>>) => {
    const user = await userModel.findById((req as RequestWithUser).user!.userId);

    if (!user) {
      res.status(404).json({
        success: false,
        message: 'Пользователь не найден'
      });
      return;
    }

    res.json({
      success: true,
      data: {
        id: user.id,
        username: user.username,
        email: user.email,
        createdAt: user.createdAt
      }
    });
  })
);

export default router;
