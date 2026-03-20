import type { ApiBlock, PostApiRequest } from '@app/api/queries/usePostQuestionnaires/usePostQuestionnaires.interface';

import { FORM_FIELDS_NAME, separationForm } from './survey.constants';
import type { FormValues } from './survey.interface';

export const transformFormToApi = (formData: FormValues): PostApiRequest => {
    const blockMap: Record<string, ApiBlock> = {};

    Object.entries(formData).forEach(([key, value]) => {
        const [blockUuid, questionUuid, fieldType] = key.split(separationForm);
        if (!blockUuid || !questionUuid || !fieldType) return;

        if (!value || (Array.isArray(value) && value.length === 0)) return;

        if (!blockMap[blockUuid]) {
            blockMap[blockUuid] = {
                block_uuid: blockUuid,
                questions: [],
            };
        }

        let question = blockMap[blockUuid].questions.find((q) => q.uuid === questionUuid);
        if (!question) {
            question = {
                uuid: questionUuid,
                answers: [],
            };
            blockMap[blockUuid].questions.push(question);
        }

        // Добавляем ответ
        switch (fieldType) {
            case FORM_FIELDS_NAME.CHECKBOX: {
                // Фильтруем массив, убирая "other" значения
                const filteredValues = (value as string[]).filter((v) => v !== FORM_FIELDS_NAME.OTHER);
                if (filteredValues.length > 0) {
                    question.answers.push({
                        type: 'checkbox',
                        value: filteredValues,
                    });
                }
                break;
            }

            case FORM_FIELDS_NAME.RADIO:
                // Проверяем, не является ли значение "other"
                if (value !== FORM_FIELDS_NAME.OTHER) {
                    question.answers.push({
                        type: 'radio',
                        value: value as string,
                    });
                }
                break;

            case FORM_FIELDS_NAME.SLIDER:
                question.answers.push({
                    type: 'slider',
                    value: Number(value),
                });
                break;

            case FORM_FIELDS_NAME.TEXT_FIELD:
            case FORM_FIELDS_NAME.OTHER:
                question.answers.push({
                    type: 'text_field',
                    value: value as string,
                });
                break;
        }
    });

    return { items: Object.values(blockMap) };
};
