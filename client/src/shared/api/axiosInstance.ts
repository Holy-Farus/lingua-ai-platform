import axios, { AxiosError } from 'axios';
import type { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios';

// Типы для ответов API
export interface ApiError {
    message: string;
    statusCode: number;
    error?: string;
}

// Создаём экземпляр axios с базовыми настройками
const axiosInstance: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    timeout: 10000, // 10 секунд таймаут
    headers: {
        'Content-Type': 'application/json',
    },
});

// Перехватчик запросов - добавляем токен авторизации
axiosInstance.interceptors.request.use(
    (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
        // Достаём токен из localStorage
        const token = localStorage.getItem('accessToken');

        // Если токен есть, добавляем в заголовок
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        // Логируем запрос в development режиме
        if (import.meta.env.DEV) {
            console.log(`🚀 [API] ${config.method?.toUpperCase()} ${config.url}`, config.data);
        }

        return config;
    },
    (error: AxiosError): Promise<AxiosError> => {
        // Обрабатываем ошибки при отправке запроса
        console.error('❌ [API] Request error:', error);
        return Promise.reject(error);
    }
);

// Перехватчик ответов - обрабатываем ответы и ошибки
axiosInstance.interceptors.response.use(
    (response: AxiosResponse): AxiosResponse => {
        // Логируем успешные ответы в development
        if (import.meta.env.DEV) {
            console.log(`✅ [API] ${response.config.method?.toUpperCase()} ${response.config.url}`, response.data);
        }
        return response;
    },
    async (error: AxiosError<ApiError>): Promise<never> => {
        // Сохраняем оригинальный запрос для возможного повторения
        const originalRequest = error.config;

        // Логируем ошибку
        console.error('❌ [API] Response error:', {
            url: error.config?.url,
            method: error.config?.method,
            status: error.response?.status,
            data: error.response?.data,
        });

        // Обработка 401 Unauthorized - пробуем обновить токен
        if (error.response?.status === 401 && originalRequest) {
            try {
                // Пытаемся получить новый токен
                const refreshToken = localStorage.getItem('refreshToken');
                if (!refreshToken) {
                    // Нет refresh токена - отправляем на логин
                    window.location.href = '/login';
                    return Promise.reject(error);
                }

                // Запрос на обновление токена
                const response = await axios.post(`${axiosInstance.defaults.baseURL}/auth/refresh`, {
                    refreshToken,
                });

                const { accessToken } = response.data;

                // Сохраняем новый токен
                localStorage.setItem('accessToken', accessToken);

                // Обновляем заголовок и повторяем оригинальный запрос
                if (originalRequest.headers) {
                    originalRequest.headers.Authorization = `Bearer ${accessToken}`;
                }

                // Повторяем оригинальный запрос
                return axiosInstance(originalRequest);
            } catch (refreshError) {
                // Не удалось обновить токен - чистим localStorage и редиректим
                localStorage.removeItem('accessToken');
                localStorage.removeItem('refreshToken');
                window.location.href = '/login';
                return Promise.reject(refreshError);
            }
        }

        // Обработка 403 Forbidden
        if (error.response?.status === 403) {
            console.warn('⚠️ [API] Access forbidden');
            // Можно показать уведомление пользователю
        }

        // Обработка 404 Not Found
        if (error.response?.status === 404) {
            console.warn('⚠️ [API] Resource not found');
        }

        // Обработка 500 Server Error
        if (error.response?.status === 500) {
            console.error('🔥 [API] Server error');
            // Можно показать сообщение о технических работах
        }

        // Пробрасываем ошибку дальше
        return Promise.reject(error);
    }
);

export default axiosInstance;