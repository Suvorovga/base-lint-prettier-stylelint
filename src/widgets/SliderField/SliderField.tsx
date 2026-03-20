import { Slider } from '@app/common';
import { memo } from 'react';
import { type FieldValues, useController } from 'react-hook-form';

import type { SliderFieldProps } from './SliderField.interface';
import styles from './SliderField.module.css';

const InnerComponent = <TFieldValues extends FieldValues = FieldValues>({
    control,
    name,
    defaultValue,
    disabled,
    rules,
    shouldUnregister,
    ...props
}: SliderFieldProps<TFieldValues>) => {
    const { field } = useController({
        control,
        defaultValue,
        disabled,
        name,
        rules,
        shouldUnregister,
    });

    const { onChange, value, ...restField } = field;

    return (
        <div className={styles.field}>
            <Slider
                {...props}
                {...restField}
                value={value !== undefined && value !== null ? [value] : undefined}
                defaultValue={defaultValue !== undefined && defaultValue !== null ? [defaultValue] : undefined}
                onValueChange={(vals) => onChange(vals[0])}
            />
        </div>
    );
};

export const SliderField = memo(InnerComponent) as typeof InnerComponent;
