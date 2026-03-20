import type { SurveyItem } from '@app/api/queries/useGetQuestionnairesOne/useGetQuestionnairesOne.interface';

import { createFieldName, getQuestionType } from './getQuestionType';
import { ANSWER_VALUES, FORM_FIELDS_NAME } from './survey.constants';
import type { FormValues } from './survey.interface';

export const generateDefaultValues = (surveyData: SurveyItem[] | undefined): FormValues => {
    const defaultValues: FormValues = {};

    if (surveyData !== null && Array.isArray(surveyData)) {
        surveyData.forEach((block) => {
            block.questions.forEach((question) => {
                const questionType = getQuestionType(question);

                switch (questionType) {
                    case ANSWER_VALUES.SLIDER: {
                        if (question.answers.slider.options) {
                            const fieldName = createFieldName(block.block.uuid, question.uuid, FORM_FIELDS_NAME.SLIDER);
                            defaultValues[fieldName] = question.answers.slider.options.min;
                        }
                        break;
                    }

                    case ANSWER_VALUES.RADIO:
                    case ANSWER_VALUES.RADIO_TEXT: {
                        const radioFieldName = createFieldName(block.block.uuid, question.uuid, FORM_FIELDS_NAME.RADIO);
                        defaultValues[radioFieldName] = '';
                        if (questionType === ANSWER_VALUES.RADIO_TEXT) {
                            const otherFieldName = createFieldName(
                                block.block.uuid,
                                question.uuid,
                                FORM_FIELDS_NAME.OTHER
                            );
                            defaultValues[otherFieldName] = '';
                        }
                        break;
                    }

                    case ANSWER_VALUES.CHECKBOX:
                    case ANSWER_VALUES.CHECKBOX_TEXT: {
                        const checkboxFieldName = createFieldName(
                            block.block.uuid,
                            question.uuid,
                            FORM_FIELDS_NAME.CHECKBOX
                        );
                        defaultValues[checkboxFieldName] = [];
                        if (questionType === ANSWER_VALUES.CHECKBOX_TEXT) {
                            const otherFieldName = createFieldName(
                                block.block.uuid,
                                question.uuid,
                                FORM_FIELDS_NAME.OTHER
                            );
                            defaultValues[otherFieldName] = '';
                        }
                        break;
                    }

                    case ANSWER_VALUES.TEXT_FIELD: {
                        const text_fieldFieldName = createFieldName(
                            block.block.uuid,
                            question.uuid,
                            FORM_FIELDS_NAME.TEXT_FIELD
                        );
                        defaultValues[text_fieldFieldName] = '';
                        break;
                    }
                }
            });
        });
    }

    return defaultValues;
};
