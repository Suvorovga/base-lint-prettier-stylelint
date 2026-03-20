import { type ChangeEvent, Children, cloneElement, isValidElement } from 'react';

import { RadioButton } from './RadioButton/RadioButton';
import type { RadioButtonProps } from './RadioButton/RadioButton.interface';
import type { RadioGroupProps } from './RadioGroup.interface';
import styles from './RadioGroup.module.css';

export const RadioGroup = ({ name, value, onChange, children }: RadioGroupProps) => {
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        onChange(e.target.value);
    };

    const radioButtons = Children.map(children, (child) => {
        if (isValidElement<RadioButtonProps>(child) && child.type === RadioButton) {
            return cloneElement(child, {
                name,
                checked: child.props.value === value,
                onChange: handleChange,
            });
        }

        return child;
    });

    return <div className={styles.radio__group}>{radioButtons}</div>;
};
