/**
 * Точка входа для всех API клиентов
 * Экспортирует готовые клиенты для каждой сущности
 */

export { default as axiosInstance } from './axiosInstance';
export { API_ENDPOINTS } from './endpoints';
export { default as ApiClient } from './apiClient';

// Здесь будут экспортироваться конкретные клиенты
// export { AuthApi } from './authApi';
// export { UserApi } from './userApi';
// export { CourseApi } from './courseApi';
// и т.д.