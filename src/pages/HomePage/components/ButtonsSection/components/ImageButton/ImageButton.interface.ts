import type { ButtonHTMLAttributes } from 'react';

export interface ImageButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    image: string;
    title: string;
    link: string;
}
