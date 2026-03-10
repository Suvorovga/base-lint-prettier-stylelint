import type { InputHTMLAttributes, ReactNode } from 'react';

export interface RadioButtonProps extends InputHTMLAttributes<HTMLInputElement> {
    children: ReactNode;
    name?: string;
    checked?: boolean;
    disabled?: boolean;
    value?: string | number | readonly string[];

    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}
