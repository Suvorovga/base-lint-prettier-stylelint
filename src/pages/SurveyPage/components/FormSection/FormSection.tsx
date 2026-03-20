import { useGetQuestionnairesOne } from '@app/api/queries/useGetQuestionnairesOne';
import { usePostQuestionnaires } from '@app/api/queries/usePostQuestionnaires';
import { Button, useScrollToElement } from '@app/common';
import stylesFormTemplate from '@app/common/ui/FormTemplate/FormTemplat.module.css';
import type { FormValues } from '@app/features';
import { buildSurveySchema } from '@app/features/survey/buildSurveySchema';
import { generateDefaultValues } from '@app/features/survey/generateDefaultValues';
import { transformFormToApi } from '@app/features/survey/transformFormToApi';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';

import { QuestionBlock } from './components/QuestionBlock';
import styles from './FormSection.module.css';

interface FromSectionProps {
    uuidForm: string;
}

export const FormSection = ({ uuidForm }: FromSectionProps) => {
    const { data: surveyDataData, isSuccess } = useGetQuestionnairesOne(uuidForm);
    const { mutate } = usePostQuestionnaires();

    const { scrollToElement } = useScrollToElement();

    const defaultValues = generateDefaultValues(surveyDataData?.data?.items);
    const schema = buildSurveySchema(surveyDataData?.data?.items);

    const methods = useForm<FormValues>({
        defaultValues,
        resolver: zodResolver(schema),
        mode: 'onTouched',
    });

    useEffect(() => {
        const newDefaultValues = generateDefaultValues(surveyDataData?.data?.items);
        methods.reset(newDefaultValues);
    }, [surveyDataData, methods]);

    const onSubmit = () => {
        methods.trigger().then((isValid) => {
            if (isValid) {
                const data = methods.getValues();
                const result = transformFormToApi(data);
                const credentials = {
                    uuid: uuidForm,
                    data: result,
                };
                mutate(credentials, {
                    onSuccess: () => {
                        methods.reset();
                    },
                });
            } else {
                const firstErrorField = document.querySelector(
                    `.${stylesFormTemplate.form__template__container__error}`
                );
                if (firstErrorField) {
                    firstErrorField.id = 'form__template__container__error';
                    scrollToElement(firstErrorField.id);
                    firstErrorField.id = '';
                }
            }
        });
    };

    return (
        <section className={styles.form__section} id="form-section">
            <FormProvider {...methods}>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                    }}
                    className={styles.form__section}
                >
                    <div className="container">
                        {surveyDataData?.data.items !== null &&
                            Array.isArray(surveyDataData?.data.items) &&
                            surveyDataData?.data.items.map((item) => {
                                return (
                                    <QuestionBlock
                                        key={item.block.uuid}
                                        block={item.block}
                                        questions={item.questions}
                                        countBlock={surveyDataData?.data.items.length}
                                    />
                                );
                            })}

                        <div className={styles.button__section}>
                            {isSuccess && (
                                <Button onClick={onSubmit} type="button">
                                    Отправить форму
                                </Button>
                            )}
                        </div>
                    </div>
                </form>
            </FormProvider>
        </section>
    );
};
