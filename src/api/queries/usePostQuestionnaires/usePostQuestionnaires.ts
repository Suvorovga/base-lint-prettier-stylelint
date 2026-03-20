import { apiClient } from '@app/api/apiClient';
import { useMutation, type UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from 'axios';

import { endpoints } from '../queries.constants';
import type { PostQuestionnairesCredentials, PostQuestionnairesInterface } from './usePostQuestionnaires.interface';

export const usePostQuestionnaires = (
    options?: UseMutationOptions<PostQuestionnairesInterface, AxiosError, PostQuestionnairesCredentials>
) =>
    useMutation<PostQuestionnairesInterface, AxiosError, PostQuestionnairesCredentials>({
        mutationFn: async (credentials) => {
            const { data } = await apiClient.post<PostQuestionnairesInterface>(
                endpoints.questionnaires.postQuestionnaires(credentials.uuid),
                credentials.data
            );

            return data;
        },
        ...options,
    });
