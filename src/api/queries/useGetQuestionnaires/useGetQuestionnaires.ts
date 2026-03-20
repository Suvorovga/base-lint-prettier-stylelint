import { apiClient } from '@app/api/apiClient';
import { useQuery, type UseQueryOptions } from '@tanstack/react-query';
import type { AxiosError } from 'axios';

import { endpoints, queryKeys } from '../queries.constants';
import type { GetQuestionnairesResponse } from './useGetQuestionnaires.interface';

export const useGetQuestionnaires = (options?: Partial<UseQueryOptions<GetQuestionnairesResponse, AxiosError>>) =>
    useQuery<GetQuestionnairesResponse, AxiosError>({
        queryKey: queryKeys.questionnaires.all(),
        queryFn: async () => {
            const { data } = await apiClient.get<GetQuestionnairesResponse>(endpoints.questionnaires.all());

            return data;
        },
        ...options,
    });
