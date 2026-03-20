import type { BaseResponse } from '@app/api/baseResponse';

export interface PostIdeaCredentials {
    category_uuid: string;
    title: string;
    description: string;
    lat: number;
    lng: number;
    username: string;
}

export interface PostIdeaResponse {
    result: boolean;
}

export type PostIdeaInterface = BaseResponse<PostIdeaResponse>;
