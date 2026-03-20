import type { QuestionType } from '@app/api/queries/useGetQuestionnairesOne/useGetQuestionnairesOne.interface';
import { createFieldName, getQuestionType } from '@app/features/survey/getQuestionType';
import { ANSWER_VALUES, FORM_FIELDS_NAME } from '@app/features/survey/survey.constants';
import { memo, useCallback, useMemo } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';

import { CheckboxGroupTemplate } from '../../../CheckboxGroupTemplate';
import { InputTemplate } from '../../../InputTemplate';
import { RadioGroupTemplate } from '../../../RadioGroupTemplate';
import { SliderTemplate } from '../../../SliderTemplate';
import styles from './Question.module.css';

interface DynamicQuestionProps {
    item: QuestionType;
    blockUuid: string;
}

export const DynamicQuestion = memo(({ item, blockUuid }: DynamicQuestionProps) => {
    const {
        register,
        setValue,
        control,
        formState: { errors },
    } = useFormContext();

    // Мемоизируем имена полей
    const fieldNames = useMemo(
        () => ({
            radio: createFieldName(blockUuid, item.uuid, FORM_FIELDS_NAME.RADIO),
            checkbox: createFieldName(blockUuid, item.uuid, FORM_FIELDS_NAME.CHECKBOX),
            slider: createFieldName(blockUuid, item.uuid, FORM_FIELDS_NAME.SLIDER),
            text_field: createFieldName(blockUuid, item.uuid, FORM_FIELDS_NAME.TEXT_FIELD),
            other: createFieldName(blockUuid, item.uuid, FORM_FIELDS_NAME.OTHER),
        }),
        [blockUuid, item.uuid]
    );

    // Отслеживаем значения
    const radioValue = useWatch({ control, name: fieldNames.radio, defaultValue: '' });
    const checkboxValues = useWatch({ control, name: fieldNames.checkbox, defaultValue: [] });

    const questionType = useMemo(() => getQuestionType(item), [item]);
    const hasOther =
        item?.answers?.text_field?.allowed && (item?.answers?.radio?.allowed || item?.answers?.checkbox?.allowed);

    // Обработчики
    const handleRadioChange = useCallback(
        (value: string | undefined) => {
            setValue(fieldNames.radio, value, {
                shouldValidate: true,
                shouldDirty: true,
                shouldTouch: true,
            });
        },
        [setValue, fieldNames.radio]
    );

    const handleCheckboxChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const value = e.target.value;
            const newValues = e.target.checked
                ? [...checkboxValues, value]
                : checkboxValues.filter((v: string) => v !== value);

            setValue(fieldNames.checkbox, newValues, {
                shouldValidate: true,
                shouldDirty: true,
                shouldTouch: true,
            });
        },
        [setValue, fieldNames.checkbox, checkboxValues]
    );

    const handleOtherChange = useCallback(
        (value: string) => {
            setValue(fieldNames.other, value, {
                shouldValidate: true,
                shouldDirty: true,
                shouldTouch: true,
            });
        },
        [setValue, fieldNames.other]
    );

    // Рендеринг
    return (
        <div className={styles.question__container}>
            {item?.answers?.radio?.allowed && (
                <RadioGroupTemplate
                    title={item.question}
                    name={item.uuid}
                    count={item.number}
                    description={item.description || undefined}
                    options={item.answers.radio.options.map((opt) => ({
                        value: opt.uuid,
                        label: opt.value,
                    }))}
                    value={radioValue}
                    onChange={handleRadioChange}
                    hasOther={hasOther && questionType === ANSWER_VALUES.RADIO_TEXT}
                    onOtherChange={handleOtherChange}
                    otherFieldName={fieldNames.other}
                    error={
                        (errors[fieldNames.radio]?.message as string) || (errors[fieldNames.other]?.message as string)
                    }
                />
            )}
            {item?.answers?.checkbox?.allowed && (
                <CheckboxGroupTemplate
                    title={item.question}
                    count={item.number}
                    description={item.description || undefined}
                    options={item.answers.checkbox.options.map((opt) => ({
                        value: opt.uuid,
                        label: opt.value,
                    }))}
                    selectedValues={checkboxValues}
                    onCheckboxChange={handleCheckboxChange}
                    hasOther={hasOther && questionType === ANSWER_VALUES.CHECKBOX_TEXT}
                    onOtherChange={handleOtherChange}
                    otherFieldName={fieldNames.other}
                    error={errors[fieldNames.checkbox]?.message as string}
                />
            )}
            {item?.answers?.slider?.allowed && item?.answers?.slider?.options && (
                <SliderTemplate
                    title={item.question}
                    count={item.number}
                    description={item.description || undefined}
                    min={item.answers.slider.options.min}
                    max={item.answers.slider.options.max}
                    step={item.answers.slider.options.step}
                    defaultValue={item.answers.slider.options.min}
                    control={control}
                    name={fieldNames.slider}
                    error={errors[fieldNames.slider]?.message as string}
                />
            )}
            {item?.answers?.text_field?.allowed && questionType === ANSWER_VALUES.TEXT_FIELD && (
                <InputTemplate
                    title={item.question}
                    count={item.number}
                    description={item.description || undefined}
                    placeholder={item.answers.text_field.options?.placeholder || 'Введите ответ'}
                    maxLength={item.answers.text_field.options?.max_size}
                    {...register(fieldNames.text_field)}
                    error={errors[fieldNames.text_field]?.message as string}
                />
            )}
        </div>
    );
});
