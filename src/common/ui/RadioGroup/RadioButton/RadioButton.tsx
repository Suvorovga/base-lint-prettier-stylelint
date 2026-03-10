import { useId } from 'react';

import type { RadioButtonProps } from './RadioButton.interface';
import styles from './RadioButton.module.css';

export const RadioButton = ({
    children,
    id: _,
    name,
    checked,
    disabled = false,
    value,
    ...props
}: RadioButtonProps) => {
    const radioId = useId();

    return (
        <div>
            <input
                type="radio"
                id={radioId}
                name={name}
                value={value}
                checked={checked}
                disabled={disabled}
                className={styles.radio}
                {...props}
            />
            <label htmlFor={radioId} className={styles.label}>
                {children}
            </label>
        </div>
    );
};
