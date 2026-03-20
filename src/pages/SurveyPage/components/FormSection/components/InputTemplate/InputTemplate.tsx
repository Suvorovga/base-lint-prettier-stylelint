import { FormTemplate, Input } from '@app/common';
import type { InputHTMLAttributes } from 'react';

interface InputTemplateProps extends InputHTMLAttributes<HTMLInputElement> {
    title: string;
    count: number;
    description?: string;
    error?: string;
}

export const InputTemplate = ({ title, count, description: _, error, ...props }: InputTemplateProps) => {
    return (
        <FormTemplate title={title} count={count} error={error}>
            <Input {...props} />
        </FormTemplate>
    );
};
