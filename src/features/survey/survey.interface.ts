import type { ANSWER_VALUES } from './survey.constants';

// Типы для формы
export interface FormValues {
    [key: string]: unknown;
}

// Тип для определения, какой тип ответа используется в вопросе
export type AnswerType = (typeof ANSWER_VALUES)[keyof typeof ANSWER_VALUES] | null;
