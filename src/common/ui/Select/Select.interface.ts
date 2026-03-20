export interface SelectOption {
    id: string;
    value: string;
    label: string;
    disabled?: boolean;
}

export interface SelectProps {
    placeholder?: string;
    options: SelectOption[];
    onChange?: (value: SelectOption | string) => void;
    onBlur?: () => void;
    defaultValue?: SelectOption;
    value?: SelectOption | string | undefined;
    name?: string;
    disabled?: boolean;
    displayValue?: (option: SelectOption) => string;
    returnValue?: (option: SelectOption) => string | SelectOption;
    invalid?: boolean;
    className?: string;
    style?: React.CSSProperties;
    variant?: '' | 'primary';
    errorMessage?: string;
}
