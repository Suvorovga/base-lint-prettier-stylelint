import { apiClient } from '@app/api/apiClient';
import { useMutation, type UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from 'axios';

import { endpoints } from '../queries.constants';
import type { PostIdeaCredentials, PostIdeaInterface } from './usePostIdea.interface';

export const usePostIdea = (options?: UseMutationOptions<PostIdeaInterface, AxiosError, PostIdeaCredentials>) =>
    useMutation<PostIdeaInterface, AxiosError, PostIdeaCredentials>({
        mutationFn: async (credentials) => {
            const { data } = await apiClient.post<PostIdeaInterface>(endpoints.ideas.postIdea(), credentials);

            return data;
        },
        ...options,
    });
