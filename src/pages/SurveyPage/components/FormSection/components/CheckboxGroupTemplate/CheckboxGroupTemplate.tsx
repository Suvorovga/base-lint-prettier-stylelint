import { CheckboxButton, FormTemplate } from '@app/common';
import { Input } from '@app/common/ui/Input';
import { FORM_FIELDS_NAME } from '@app/features/survey/survey.constants';
import { useEffect, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import styles from './CheckboxGroupTemplate.module.css';

interface CheckboxOption {
    value: string;
    label: string;
}

interface CheckboxGroupTemplateProps {
    title: string;
    count: number;
    description?: string;
    options: CheckboxOption[];
    hasOther?: boolean;
    selectedValues?: string[];
    otherFieldName?: string;
    onCheckboxChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onOtherChange?: (value: string) => void;
    error?: string;
}

export const CheckboxGroupTemplate = ({
    title,
    count,
    description,
    options,
    hasOther = false,
    selectedValues = [],
    onCheckboxChange,
    onOtherChange,
    otherFieldName,
    error,
}: CheckboxGroupTemplateProps) => {
    const [showOtherInput, setShowOtherInput] = useState(false);
    const { control } = useFormContext();

    useEffect(() => {
        setShowOtherInput(selectedValues.includes(FORM_FIELDS_NAME.OTHER));
    }, [selectedValues]);

    const allOptions = hasOther ? [...options, { value: FORM_FIELDS_NAME.OTHER, label: 'Другое' }] : options;

    return (
        <FormTemplate title={title} count={count} description={description} error={error}>
            <div className={styles.checkbox__group}>
                {allOptions.map((item) => (
                    <CheckboxButton
                        key={item.value}
                        name={`checkbox-${title}`}
                        value={item.value}
                        checked={selectedValues.includes(item.value)}
                        onChange={onCheckboxChange}
                    >
                        {item.label}
                    </CheckboxButton>
                ))}
            </div>

            {showOtherInput && hasOther && otherFieldName && (
                <div className={styles.other__input}>
                    <Controller
                        name={otherFieldName}
                        control={control}
                        defaultValue={''}
                        render={({ field }) => (
                            <Input
                                placeholder="Введите ваш вариант"
                                value={field.value}
                                onChange={(e) => {
                                    field.onChange(e);
                                    onOtherChange?.(e.target.value);
                                }}
                                onBlur={field.onBlur}
                                autoFocus
                            />
                        )}
                    />
                </div>
            )}
        </FormTemplate>
    );
};
