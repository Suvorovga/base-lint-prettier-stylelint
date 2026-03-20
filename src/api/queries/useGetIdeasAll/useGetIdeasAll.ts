import { apiClient } from '@app/api/apiClient';
import { useQuery, type UseQueryOptions } from '@tanstack/react-query';
import type { AxiosError } from 'axios';

import { endpoints, queryKeys } from '../queries.constants';
import type { GetIdeasResponse } from './useGetIdeasAll.interface';

export const useGetIdeasAll = (options?: Partial<UseQueryOptions<GetIdeasResponse, AxiosError>>) =>
    useQuery<GetIdeasResponse, AxiosError>({
        queryKey: queryKeys.ideas.all(),
        queryFn: async () => {
            const { data } = await apiClient.get<GetIdeasResponse>(endpoints.ideas.all());

            return data;
        },
        ...options,
    });
