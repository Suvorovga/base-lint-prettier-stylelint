import { FormTemplate, Input, RadioButton, RadioGroup } from '@app/common';
import type { RadioGroupProps, ValueType } from '@app/common/ui/RadioGroup/RadioGroup.interface';
import { FORM_FIELDS_NAME } from '@app/features/survey/survey.constants';
import { useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

interface RadioGroupTemplateProps extends Omit<RadioGroupProps, 'onChange' | 'children'> {
    title: string;
    count: number;
    options: Array<{ value: string; label: string }>;
    description?: string;
    hasOther?: boolean;
    onOtherChange?: (value: string) => void;
    otherFieldName?: string;
    onChange: (value: ValueType) => void;
    error?: string;
}

export const RadioGroupTemplate = ({
    title,
    count,
    onChange,
    name,
    value,
    options,
    description,
    hasOther = false,
    onOtherChange,
    otherFieldName,
    error,
    ...props
}: RadioGroupTemplateProps) => {
    const [showOtherInput, setShowOtherInput] = useState(false);
    const { control } = useFormContext();

    const handleRadioChange = (newValue: ValueType) => {
        const normalizedValue = newValue ?? '';
        onChange(normalizedValue);
        setShowOtherInput(normalizedValue === FORM_FIELDS_NAME.OTHER);

        // Если переключились с "другое" на другой вариант, очищаем поле
        if (normalizedValue !== FORM_FIELDS_NAME.OTHER && onOtherChange) {
            onOtherChange('');
        }
    };

    const allOptions = hasOther ? [...options, { value: FORM_FIELDS_NAME.OTHER, label: 'Другое' }] : options;

    return (
        <FormTemplate title={title} count={count} description={description} error={error}>
            <RadioGroup name={name} value={value} onChange={handleRadioChange} {...props}>
                {allOptions.map((item) => (
                    <RadioButton key={item.value} value={item.value}>
                        {item.label}
                    </RadioButton>
                ))}
            </RadioGroup>
            {showOtherInput && hasOther && otherFieldName && (
                <>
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
                </>
            )}
        </FormTemplate>
    );
};
