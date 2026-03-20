// import { FilterLowIcon, isString } from '@app/common';
import { FilterLowIcon } from '@app/assets/svg';
import { Listbox } from '@headlessui/react';
import clsx from 'clsx';
import { forwardRef, Fragment } from 'react';

import type { SelectOption, SelectProps } from './Select.interface';
import styles from './Select.module.css';

export const Select = forwardRef(
    (
        {
            disabled = false,
            options = [],
            placeholder = 'Выберите значение',
            onChange,
            onBlur,
            defaultValue,
            displayValue,
            returnValue,
            value,
            className,
            name,
            invalid,
            variant,
            errorMessage,
            ...props
        }: SelectProps,
        ref: React.ForwardedRef<HTMLButtonElement>
    ) => (
        <Listbox
            {...props}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            className={clsx(styles.select, className)}
            disabled={disabled}
            name={name}
            as="div"
        >
            {({ open, value: selectedValue }) => {
                const label = (() => {
                    if (selectedValue) {
                        if (typeof selectedValue === 'string') {
                            return selectedValue;
                        }
                        if (displayValue && typeof selectedValue === 'object') {
                            return displayValue(selectedValue);
                        }
                        return (selectedValue as SelectOption).label;
                    }
                    return placeholder;
                })();

                return (
                    <div className={styles.select__container}>
                        <Listbox.Button
                            className={clsx(styles.select__trigger, {
                                [styles['select__trigger--active']]: open,
                                [styles['select__trigger--invalid']]: invalid,
                                [styles['select__trigger__primary']]: variant === 'primary',
                                [styles['select__trigger__primary__error']]: variant === 'primary' && errorMessage,
                            })}
                            onBlur={onBlur}
                            ref={ref}
                        >
                            <p className={styles.trigger__label}>{label}</p>
                            <FilterLowIcon />
                        </Listbox.Button>
                        <Listbox.Options
                            className={clsx(styles.select__options, {
                                [styles['select__options--primary']]: variant === 'primary',
                            })}
                        >
                            {options.map((option) => (
                                <Listbox.Option
                                    key={option.id}
                                    value={returnValue ? returnValue(option) : option}
                                    disabled={option.disabled}
                                    as={Fragment}
                                >
                                    {({ selected, active, disabled: itemDisabled }) => (
                                        <li
                                            className={clsx(styles.options__item, {
                                                [styles['options__item--selected']]: selected,
                                                [styles['select__option--active']]: active,
                                                [styles['select__option--disabled']]: itemDisabled,
                                                [styles['select__option__primary']]: variant === 'primary',
                                            })}
                                        >
                                            {option.label}
                                        </li>
                                    )}
                                </Listbox.Option>
                            ))}
                        </Listbox.Options>

                        {errorMessage && <span className={styles.error__message}>{errorMessage}</span>}
                    </div>
                );
            }}
        </Listbox>
    )
);
Select.displayName = 'Select';
