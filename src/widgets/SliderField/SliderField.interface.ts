import { Slider } from '@app/common';
import type { Control, FieldPath, FieldValues, UseControllerProps } from 'react-hook-form';

type SliderProps = Omit<React.ComponentPropsWithoutRef<typeof Slider>, 'defaultValue' | 'value' | 'onValueChange'>;

export type SliderFieldProps<
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = UseControllerProps<TFieldValues, TName> &
    SliderProps & {
        control: Control<TFieldValues>;
        title: string;
        tooltip?: string;
        required?: boolean;
        defaultValue?: number;
    };
