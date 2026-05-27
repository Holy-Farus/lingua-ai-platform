/**
 * Список всех API эндпоинтов приложения
 * Базовый URL: http://localhost:5000/api (из .env)
 */

export const API_ENDPOINTS = {
    // Auth endpoints
    AUTH: {
        LOGIN: '/auth/login',
        REGISTER: '/auth/register',
        LOGOUT: '/auth/logout',
        REFRESH: '/auth/refresh',
        ME: '/auth/me',
    },

    // Users endpoints
    USERS: {
        PROFILE: '/users/profile',
        UPDATE: '/users/update',
        CHANGE_PASSWORD: '/users/change-password',
        SETTINGS: '/users/settings',
    },

    // Courses endpoints
    COURSES: {
        LIST: '/courses',
        DETAIL: (id: string) => `/courses/${id}`,
        CREATE: '/courses',
        UPDATE: (id: string) => `/courses/${id}`,
        DELETE: (id: string) => `/courses/${id}`,
        LESSONS: (courseId: string) => `/courses/${courseId}/lessons`,
    },

    // Lessons endpoints
    LESSONS: {
        DETAIL: (id: string) => `/lessons/${id}`,
        COMPLETE: (id: string) => `/lessons/${id}/complete`,
        EXERCISES: (lessonId: string) => `/lessons/${lessonId}/exercises`,
    },

    // Exercises endpoints
    EXERCISES: {
        DETAIL: (id: string) => `/exercises/${id}`,
        SUBMIT: (id: string) => `/exercises/${id}/submit`,
        CHECK: (id: string) => `/exercises/${id}/check`,
    },

    // Vocabulary endpoints
    VOCABULARY: {
        LIST: '/vocabulary',
        ADD: '/vocabulary',
        UPDATE: (id: string) => `/vocabulary/${id}`,
        DELETE: (id: string) => `/vocabulary/${id}`,
        FILTER_BY_STATUS: (status: string) => `/vocabulary?status=${status}`,
    },

    // Achievements endpoints
    ACHIEVEMENTS: {
        LIST: '/achievements',
        USER: '/achievements/user',
        DETAIL: (id: string) => `/achievements/${id}`,
    },

    // AI Chat endpoints
    AI_CHAT: {
        SESSIONS: '/ai/chat/sessions',
        SESSION: (id: string) => `/ai/chat/sessions/${id}`,
        MESSAGES: (sessionId: string) => `/ai/chat/sessions/${sessionId}/messages`,
        SEND: '/ai/chat/send',
    },

    // Admin endpoints
    ADMIN: {
        USERS: '/admin/users',
        USER: (id: string) => `/admin/users/${id}`,
        COURSES: '/admin/courses',
        STATS: '/admin/stats',
        MODERATE: (id: string) => `/admin/moderate/${id}`,
    },
} as const;

// Тип для всех эндпоинтов (можно импортировать в других файлах)
export type ApiEndpoints = typeof API_ENDPOINTS;