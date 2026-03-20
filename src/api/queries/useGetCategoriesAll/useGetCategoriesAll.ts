import { apiClient } from '@app/api/apiClient';
import { useQuery, type UseQueryOptions } from '@tanstack/react-query';
import type { AxiosError } from 'axios';

import { endpoints, queryKeys, STALE_TIME } from '../queries.constants';
import type { GetCategoriesResponse } from './useGetCategoriesAll.interface';

export const useGetCategoriesAll = (options?: Partial<UseQueryOptions<GetCategoriesResponse, AxiosError>>) =>
    useQuery<GetCategoriesResponse, AxiosError>({
        queryKey: queryKeys.categories.all(),
        queryFn: async () => {
            const { data } = await apiClient.get<GetCategoriesResponse>(endpoints.categories.all());

            return data;
        },
        staleTime: STALE_TIME,
        ...options,
    });
