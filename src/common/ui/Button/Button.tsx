import type { ButtonProps } from './Button.interface';
import styles from './Button.module.css';

export const Button = ({ children, ...props }: ButtonProps) => {
    return (
        <button {...props} className={styles.button}>
            {children}
        </button>
    );
};
