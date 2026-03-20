import { Select } from '@app/common/ui/Select';
import { Controller, useFormContext } from 'react-hook-form';

interface OptionType {
    id: string;
    value: string;
    label: string;
}
interface SelectFieldProps {
    name: string;
    placeholder?: string;
    options: OptionType[];
}

export const SelectField = ({ name, placeholder, options }: SelectFieldProps) => {
    const {
        control,
        formState: { errors },
    } = useFormContext();

    return (
        <Controller
            name={name}
            control={control}
            render={({ field: { onChange, value } }) => (
                <Select
                    value={value}
                    placeholder={placeholder}
                    options={options}
                    onChange={(option) => onChange(option)}
                    invalid={!!errors[name]}
                    errorMessage={errors[name]?.message as string}
                />
            )}
        />
    );
};
