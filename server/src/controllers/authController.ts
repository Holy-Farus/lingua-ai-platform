import { Request, Response } from 'express';
import { User } from '../models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Регистрация пользователя
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password, username, nativeLanguage, learningLanguage } = req.body;

    // Валидация обязательных полей
    if (!email || !password || !username) {
      res.status(400).json({
        success: false,
        message: 'Email, password и username обязательны',
      });
      return;
    }

    // Валидация email формата
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({
        success: false,
        message: 'Некорректный формат email',
      });
      return;
    }

    // Валидация пароля (минимум 6 символов)
    if (password.length < 6) {
      res.status(400).json({
        success: false,
        message: 'Пароль должен содержать минимум 6 символов',
      });
      return;
    }

    // Проверка существует ли пользователь с таким email
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      res.status(409).json({
        success: false,
        message: 'Пользователь с таким email уже существует',
      });
      return;
    }

    // Хэширование пароля
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Создание пользователя
    const user = await User.create({
      email,
      password: hashedPassword,
      username,
      nativeLanguage: nativeLanguage || 'ru',
      learningLanguage: learningLanguage || 'en',
      role: 'user',
      streak: 0,
      totalXP: 0,
    });

    // Генерация JWT токена
    const secret = process.env.JWT_SECRET || 'default_secret';
    const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
    const token = jwt.sign({ userId: user.id, email: user.email, role: user.role }, secret, {
      expiresIn: expiresIn,
    } as jwt.SignOptions);

    res.status(201).json({
      success: true,
      message: 'Пользователь успешно зарегистрирован',
      data: {
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          role: user.role,
          nativeLanguage: user.nativeLanguage,
          learningLanguage: user.learningLanguage,
          level: user.level,
          streak: user.streak,
          totalXP: user.totalXP,
        },
        token,
      },
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера при регистрации',
    });
  }
};

// Вход пользователя (Login) - заготовка
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({
        success: false,
        message: 'Email и пароль обязательны',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Login endpoint ready',
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера при входе',
    });
  }
};

// Получить текущего пользователя - заготовка
export const getMe = async (req: Request, res: Response): Promise<void> => {
  try {
    res.status(200).json({
      success: true,
      message: 'getMe endpoint ready',
    });
  } catch (error) {
    console.error('GetMe error:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера',
    });
  }
};

// Выход пользователя - заготовка
export const logout = async (req: Request, res: Response): Promise<void> => {
  try {
    res.status(200).json({
      success: true,
      message: 'Выход выполнен успешно',
    });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка сервера при выходе',
    });
  }
};
