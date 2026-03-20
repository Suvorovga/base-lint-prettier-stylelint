import type { SurveyItem } from '@app/api/queries/useGetQuestionnairesOne/useGetQuestionnairesOne.interface';
import { z } from 'zod';

import { createFieldName, getQuestionType } from './getQuestionType';
import { ANSWER_VALUES, FORM_FIELDS_NAME } from './survey.constants';

const requiredString = () => z.string().min(1, 'Обязательное поле');

export const buildSurveySchema = (surveyData: SurveyItem[] | undefined) => {
    const shape: Record<string, z.ZodTypeAny> = {};

    if (surveyData !== null && Array.isArray(surveyData)) {
        surveyData.forEach((block) => {
            block.questions.forEach((question) => {
                const questionType = getQuestionType(question);

                switch (questionType) {
                    case ANSWER_VALUES.SLIDER: {
                        if (question.answers.slider.options) {
                            const fieldName = createFieldName(block.block.uuid, question.uuid, FORM_FIELDS_NAME.SLIDER);
                            shape[fieldName] = z.number();
                        }
                        break;
                    }

                    case ANSWER_VALUES.RADIO:
                        shape[createFieldName(block.block.uuid, question.uuid, FORM_FIELDS_NAME.RADIO)] =
                            requiredString();
                        break;

                    case ANSWER_VALUES.RADIO_TEXT: {
                        const radioField = createFieldName(block.block.uuid, question.uuid, FORM_FIELDS_NAME.RADIO);
                        const otherField = createFieldName(block.block.uuid, question.uuid, FORM_FIELDS_NAME.OTHER);

                        shape[radioField] = requiredString();
                        shape[otherField] = z.string().optional();
                        break;
                    }

                    case ANSWER_VALUES.CHECKBOX:
                        shape[createFieldName(block.block.uuid, question.uuid, FORM_FIELDS_NAME.CHECKBOX)] = z
                            .array(z.string())
                            .min(1, 'Обязательное поле');
                        break;

                    case ANSWER_VALUES.CHECKBOX_TEXT: {
                        const checkboxField = createFieldName(
                            block.block.uuid,
                            question.uuid,
                            FORM_FIELDS_NAME.CHECKBOX
                        );
                        const otherField = createFieldName(block.block.uuid, question.uuid, FORM_FIELDS_NAME.OTHER);

                        shape[checkboxField] = z.array(z.string()).min(1, 'Обязательное поле');
                        shape[otherField] = z.string().optional();
                        break;
                    }

                    case ANSWER_VALUES.TEXT_FIELD:
                        shape[createFieldName(block.block.uuid, question.uuid, FORM_FIELDS_NAME.TEXT_FIELD)] =
                            requiredString();
                        break;

                    default:
                        break;
                }
            });
        });
    }

    return z.object(shape).superRefine((data, ctx) => {
        if (surveyData !== null && Array.isArray(surveyData)) {
            surveyData.forEach((block) => {
                block.questions.forEach((question) => {
                    const questionType = getQuestionType(question);

                    if (questionType === ANSWER_VALUES.RADIO_TEXT) {
                        const radioField = createFieldName(block.block.uuid, question.uuid, FORM_FIELDS_NAME.RADIO);
                        const otherField = createFieldName(block.block.uuid, question.uuid, FORM_FIELDS_NAME.OTHER);
                        const radioValue = data[radioField] as string | undefined;
                        const otherValue = data[otherField] as string | undefined;

                        if (radioValue === FORM_FIELDS_NAME.OTHER && (!otherValue || otherValue.trim() === '')) {
                            ctx.addIssue({
                                code: z.ZodIssueCode.custom,
                                path: [otherField],
                                message: 'Обязательное поле',
                            });
                        }
                    }

                    if (questionType === ANSWER_VALUES.CHECKBOX_TEXT) {
                        const checkboxField = createFieldName(
                            block.block.uuid,
                            question.uuid,
                            FORM_FIELDS_NAME.CHECKBOX
                        );
                        const otherField = createFieldName(block.block.uuid, question.uuid, FORM_FIELDS_NAME.OTHER);
                        const checkboxValue = data[checkboxField] as string[] | undefined;
                        const otherValue = data[otherField] as string | undefined;

                        const hasCheckboxSelection = Boolean(checkboxValue && checkboxValue.length > 0);
                        const hasOtherValue = Boolean(otherValue && otherValue.trim() !== '');

                        if (!hasCheckboxSelection && !hasOtherValue) {
                            ctx.addIssue({
                                code: z.ZodIssueCode.custom,
                                path: [checkboxField],
                                message: 'Выберите хотя бы одну опцию',
                            });
                        }

                        if (checkboxValue?.includes(FORM_FIELDS_NAME.OTHER) && !hasOtherValue) {
                            ctx.addIssue({
                                code: z.ZodIssueCode.custom,
                                path: [otherField],
                                message: 'Обязательное поле',
                            });
                        }
                    }
                });
            });
        }
    });
};
