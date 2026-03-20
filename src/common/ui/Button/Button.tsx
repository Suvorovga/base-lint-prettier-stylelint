import clsx from 'clsx';

import type { ButtonProps } from './Button.interface';
import styles from './Button.module.css';

export const Button = ({ children, className, ...props }: ButtonProps) => {
    return (
        <button {...props} className={clsx(styles.button, className)}>
            {children}
        </button>
    );
};
