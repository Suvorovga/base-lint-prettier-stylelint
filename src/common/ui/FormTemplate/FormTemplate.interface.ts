import type { ReactNode } from 'react';

export interface FormTemplateProps {
    children: ReactNode;
    title?: string;
    count?: number;
    description?: string;
    error?: string;
}
