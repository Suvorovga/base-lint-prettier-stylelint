import type { QuestionType } from '@app/api/queries/useGetQuestionnairesOne/useGetQuestionnairesOne.interface';

import { ANSWER_VALUES, separationForm } from './survey.constants';
import type { AnswerType } from './survey.interface';

export const getQuestionType = (question: QuestionType): AnswerType => {
    const { radio, checkbox, slider, text_field } = question.answers;

    // Определяем комбинации
    if (radio?.allowed && text_field?.allowed) return ANSWER_VALUES.RADIO_TEXT;
    if (checkbox?.allowed && text_field?.allowed) return ANSWER_VALUES.CHECKBOX_TEXT;

    // Определяем одиночные типы
    if (radio?.allowed) return ANSWER_VALUES.RADIO;
    if (checkbox?.allowed) return ANSWER_VALUES.CHECKBOX;
    if (slider?.allowed) return ANSWER_VALUES.SLIDER;
    if (text_field?.allowed) return ANSWER_VALUES.TEXT_FIELD;

    return null;
};

// Создаем уникальное имя поля для react-hook-form
export const createFieldName = (blockUuid: string, questionUuid: string, fieldType: string) => {
    return `${blockUuid}${separationForm}${questionUuid}${separationForm}${fieldType}`;
};
