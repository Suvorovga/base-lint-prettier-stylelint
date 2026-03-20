import type { BaseResponse } from '@app/api/baseResponse';

export type Delete = {
    success: boolean;
};

export type DeleteTemplateResponse = BaseResponse<Delete>;
