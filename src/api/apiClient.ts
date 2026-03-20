import axios from 'axios';
import { toast } from 'react-toastify';

export const apiClient = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

const showErrors = new Set<string>();

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const { status, data } = error.response || {};
        if (status === 500) {
            const errorId = 'server-error-500';
            if (!showErrors.has(errorId)) {
                showErrors.add(errorId);
                toast.error('Ошибка сервера. Попробуйте позже', { toastId: errorId });
            }
        }

        if ('errors' in data && Array.isArray(data.errors)) {
            data.errors.forEach((error: { message: string }) => {
                if (typeof error.message === 'string' && error.message.trim() !== '') {
                    const errorId = `error-${error.message}`;
                    if (!showErrors.has(errorId)) {
                        showErrors.add(errorId);
                        toast.error(error.message, {
                            toastId: errorId,
                        });
                    }
                }
            });
        }

        return Promise.reject(error);
    }
);
