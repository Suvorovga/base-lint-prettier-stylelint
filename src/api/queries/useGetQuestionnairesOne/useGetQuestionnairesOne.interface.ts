import type { BaseResponse } from '@app/api/baseResponse';

export interface Block {
    uuid: string;
    number: number;
    title: string;
    description: string;
}

interface RadioOption {
    uuid: string;
    value: string;
}

interface RadioAnswer {
    allowed: boolean;
    options: RadioOption[];
}

interface CheckboxAnswer {
    allowed: boolean;
    options: RadioOption[];
}

interface SliderOptions {
    step: number;
    min: number;
    max: number;
}

interface SliderAnswer {
    allowed: boolean;
    options: SliderOptions;
}

interface TextFieldOptions {
    max_size: number;
    placeholder?: string;
}
interface TextFieldAnswer {
    allowed: boolean;
    options: TextFieldOptions;
}
interface Answers {
    radio: RadioAnswer;
    checkbox: CheckboxAnswer;
    slider: SliderAnswer;
    text_field: TextFieldAnswer;
}
export interface QuestionType {
    uuid: string;
    number: number;
    question: string;
    description: string;
    answers: Answers;
}
export interface SurveyItem {
    block: Block;
    questions: QuestionType[];
}

export interface GetQuestionnairesOne {
    items: SurveyItem[];
}

export type GetQuestionnairesOneResponse = BaseResponse<GetQuestionnairesOne>;
