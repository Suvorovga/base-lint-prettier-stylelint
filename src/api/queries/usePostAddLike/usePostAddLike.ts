// usePostAddLike.ts
import { apiClient } from '@app/api/apiClient';
import { useMutation, type UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError, AxiosResponse } from 'axios';

import { endpoints } from '../queries.constants';
import type { PostAddLikeCredentials } from './usePostAddLike.interface';

export const usePostAddLike = (options?: UseMutationOptions<AxiosResponse<void>, AxiosError, PostAddLikeCredentials>) =>
    useMutation<AxiosResponse<void>, AxiosError, PostAddLikeCredentials>({
        mutationFn: async (credentials) => {
            const response = await apiClient.post<void>(endpoints.ideas.postAddLike(credentials.uuid), credentials);
            return response;
        },
        ...options,
    });
