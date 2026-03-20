import type { BaseResponse } from '@app/api/baseResponse';

interface GetIdeasItem {
    uuid: string;
    category_uuid: string;
    title: string;
    likes: number;
    lat: number;
    lng: number;
    description: string;
}

interface GetIdeas {
    items: GetIdeasItem[];
}

export type GetIdeasResponse = BaseResponse<GetIdeas>;
