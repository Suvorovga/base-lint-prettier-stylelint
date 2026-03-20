import type { BaseResponse } from '@app/api/baseResponse';

interface GetQuestionnairesItems {
    uuid: string;
    title: string;
    description: string;
}

export interface GetQuestionnaires {
    items: GetQuestionnairesItems[];
}

export type GetQuestionnairesResponse = BaseResponse<GetQuestionnaires>;
