import { apiClient } from '@app/api/apiClient';
import { useQuery, type UseQueryOptions } from '@tanstack/react-query';
import type { AxiosError } from 'axios';

import { endpoints, queryKeys } from '../queries.constants';
import type { GetQuestionnairesOneResponse } from './useGetQuestionnairesOne.interface';

export const useGetQuestionnairesOne = (
    uuid: string,
    options?: Partial<UseQueryOptions<GetQuestionnairesOneResponse, AxiosError>>
) =>
    useQuery<GetQuestionnairesOneResponse, AxiosError>({
        queryKey: queryKeys.questionnaires.one(uuid),
        queryFn: async () => {
            const { data } = await apiClient.get<GetQuestionnairesOneResponse>(endpoints.questionnaires.one(uuid));

            return data;
        },
        ...options,
    });
