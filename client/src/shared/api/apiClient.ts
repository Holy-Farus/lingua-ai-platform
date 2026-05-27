import type { AxiosResponse, AxiosError } from 'axios';
import axiosInstance from './axiosInstance';
import type { ApiError } from './axiosInstance';

// Базовый класс для всех API запросов
class ApiClient {
    // GET запрос
    protected async get<T>(url: string, params?: object): Promise<T> {
        try {
            const response: AxiosResponse<T> = await axiosInstance.get(url, { params });
            return response.data;
        } catch (error) {
            this.handleError(error as AxiosError<ApiError>);
            throw error;
        }
    }

    // POST запрос
    protected async post<T>(url: string, data?: object): Promise<T> {
        try {
            const response: AxiosResponse<T> = await axiosInstance.post(url, data);
            return response.data;
        } catch (error) {
            this.handleError(error as AxiosError<ApiError>);
            throw error;
        }
    }

    // PUT запрос
    protected async put<T>(url: string, data?: object): Promise<T> {
        try {
            const response: AxiosResponse<T> = await axiosInstance.put(url, data);
            return response.data;
        } catch (error) {
            this.handleError(error as AxiosError<ApiError>);
            throw error;
        }
    }

    // PATCH запрос
    protected async patch<T>(url: string, data?: object): Promise<T> {
        try {
            const response: AxiosResponse<T> = await axiosInstance.patch(url, data);
            return response.data;
        } catch (error) {
            this.handleError(error as AxiosError<ApiError>);
            throw error;
        }
    }

    // DELETE запрос
    protected async delete<T>(url: string): Promise<T> {
        try {
            const response: AxiosResponse<T> = await axiosInstance.delete(url);
            return response.data;
        } catch (error) {
            this.handleError(error as AxiosError<ApiError>);
            throw error;
        }
    }

    // Централизованная обработка ошибок
    private handleError(error: AxiosError<ApiError>): never {
        // Можно добавить логику показа уведомлений
        const message = error.response?.data?.message || error.message || 'Произошла ошибка';

        // В development режиме выводим подробности
        if (import.meta.env.DEV) {
            console.error('🔥 [ApiClient] Error details:', {
                url: error.config?.url,
                method: error.config?.method,
                status: error.response?.status,
                message,
                data: error.response?.data,
            });
        }

        // Здесь можно вызвать toast уведомление
        // toast.error(message);

        throw error;
    }
}

export default ApiClient;