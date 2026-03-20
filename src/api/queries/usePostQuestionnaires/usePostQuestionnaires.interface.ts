import type { BaseResponse } from '@app/api/baseResponse';

export type PostAnswerType = 'radio' | 'checkbox' | 'slider' | 'text_field';

export type PostValue = string | string[] | number | null;

export interface PostAnswer {
    type: PostAnswerType;
    value: PostValue;
}

export interface PostApiQuestion {
    uuid: string;
    answers: PostAnswer[];
}

export interface ApiBlock {
    block_uuid: string;
    questions: PostApiQuestion[];
}

export interface PostApiRequest {
    items: ApiBlock[];
}

export interface PostQuestionnairesCredentials {
    uuid: string;
    data: PostApiRequest;
}

export interface PostQuestionnairesResponse {
    result: boolean;
}

export type PostQuestionnairesInterface = BaseResponse<PostQuestionnairesResponse>;
