import React, { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { AuthContext, STORAGE_KEYS } from "../../context/AuthContext";
import type { User } from "../../context/AuthContext";
import axiosInstance from "../../shared/api/axiosInstance";
import { API_ENDPOINTS } from "../../shared/api/endpoints";

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Проверяем, есть ли сохранённый пользователь при загрузке
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
        const savedUser = localStorage.getItem(STORAGE_KEYS.USER);

        if (token && savedUser) {
          // Устанавливаем пользователя из localStorage
          setUser(JSON.parse(savedUser));

          // Проверяем валидность токена на сервере
          await fetchCurrentUser();
        } else {
          // Если нет токена, просто заканчиваем загрузку
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Ошибка при инициализации авторизации:", error);
        // При ошибке чистим localStorage
        localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
        localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
        localStorage.removeItem(STORAGE_KEYS.USER);
        setUser(null);
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Получение данных текущего пользователя
  const fetchCurrentUser = async () => {
    try {
      setIsLoading(true);
      const response = await axiosInstance.get(API_ENDPOINTS.AUTH.ME);
      const userData = response.data;

      setUser(userData);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
    } catch (error) {
      console.error("Не удалось получить данные пользователя:", error);
      // Если токен невалидный, чистим localStorage
      localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  // Логин
  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      const response = await axiosInstance.post(API_ENDPOINTS.AUTH.LOGIN, {
        email,
        password,
      });

      const { accessToken, refreshToken, user: userData } = response.data;

      // Сохраняем токены в localStorage
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, accessToken);
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));

      // Обновляем состояние
      setUser(userData);
    } catch (error) {
      console.error("Ошибка при входе:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Регистрация
  const register = async (name: string, email: string, password: string) => {
    try {
      setIsLoading(true);
      const response = await axiosInstance.post(API_ENDPOINTS.AUTH.REGISTER, {
        name,
        email,
        password,
      });

      const { accessToken, refreshToken, user: userData } = response.data;

      // Сохраняем токены в localStorage
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, accessToken);
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));

      // Обновляем состояние
      setUser(userData);
    } catch (error) {
      console.error("Ошибка при регистрации:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Выход
  const logout = async () => {
    try {
      setIsLoading(true);
      // Отправляем запрос на выход (если нужно)
      await axiosInstance.post(API_ENDPOINTS.AUTH.LOGOUT);
    } catch (error) {
      console.error("Ошибка при выходе:", error);
    } finally {
      // В любом случае чистим localStorage и состояние
      localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
      setUser(null);
      setIsLoading(false);

      // Редирект на страницу входа
      window.location.href = "/login";
    }
  };

  // Обновление данных пользователя
  const updateUser = async (userData: Partial<User>) => {
    try {
      setIsLoading(true);
      const response = await axiosInstance.put(
        API_ENDPOINTS.USERS.UPDATE,
        userData,
      );

      const updatedUser = response.data;

      // Обновляем в состоянии и localStorage
      setUser(updatedUser);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updatedUser));
    } catch (error) {
      console.error("Ошибка при обновлении пользователя:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Значение контекста
  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
