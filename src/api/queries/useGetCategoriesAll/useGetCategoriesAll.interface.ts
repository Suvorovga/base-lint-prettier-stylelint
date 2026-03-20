import type { BaseResponse } from '@app/api/baseResponse';

interface GetCategoriesItem {
    uuid: string;
    title: string;
    color: string;
    description: string;
}

interface GetCategories {
    items: GetCategoriesItem[];
}

export type GetCategoriesResponse = BaseResponse<GetCategories>;
