import type { BaseResponse } from '@app/api/baseResponse';

export interface Credentials {
    text: string;
}

export type PutTemplateResponse = BaseResponse<Credentials>;
