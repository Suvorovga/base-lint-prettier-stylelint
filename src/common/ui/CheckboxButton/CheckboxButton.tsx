import { useId } from 'react';

import type { CheckboxButtonProps } from './CheckboxButton.interface';
import styles from './CheckboxButton.module.css';

export const CheckboxButton = ({
    children,
    id: _,
    name,
    checked,
    disabled = false,
    value,
    ...props
}: CheckboxButtonProps) => {
    const radioId = useId();

    return (
        <div>
            <input
                type="checkbox"
                id={radioId}
                name={name}
                value={value}
                checked={checked}
                disabled={disabled}
                className={styles.checkbox}
                {...props}
            />
            <label htmlFor={radioId} className={styles.label}>
                {children}
            </label>
        </div>
    );
};
