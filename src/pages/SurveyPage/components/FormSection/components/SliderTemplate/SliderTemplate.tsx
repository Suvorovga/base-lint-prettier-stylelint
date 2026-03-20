import { FormTemplate } from '@app/common';
import type { SliderProps } from '@app/common/ui/Slider/Slider.interface';
import type { FormValues } from '@app/features';
import { SliderField } from '@app/widgets/SliderField';
import type { Control } from 'react-hook-form';

interface SliderTemplateProps extends Omit<SliderProps, 'defaultValue'> {
    title: string;
    count: number;
    description?: string;
    name: string;
    control: Control<FormValues>;
    defaultValue?: number;
    error?: string;
}

export const SliderTemplate = ({
    title,
    count,
    description: _,
    control,
    name,
    error,
    ...props
}: SliderTemplateProps) => {
    return (
        <FormTemplate title={title} count={count} error={error}>
            <SliderField control={control} name={name} title={title} {...props} />
        </FormTemplate>
    );
};
