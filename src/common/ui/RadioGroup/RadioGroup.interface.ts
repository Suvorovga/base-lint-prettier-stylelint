import type { ReactNode } from 'react';

export type ValueType = string | undefined;

export interface RadioGroupProps {
    name: string;
    value: ValueType;
    onChange: (value: ValueType) => void;
    children: ReactNode;
}
