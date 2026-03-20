import { Root, Thumb, Track } from '@radix-ui/react-slider';
import clsx from 'clsx';
import { forwardRef } from 'react';

import type { SliderProps } from './Slider.interface';
import styles from './Slider.module.css';

export const Slider = forwardRef<React.ElementRef<typeof Root>, SliderProps>(
    ({ className, min = 1, max = 10, defaultValue, value, disabled, ...props }, ref) => {
        return (
            <div className={styles.slider__wrapper}>
                <Root
                    {...props}
                    min={min}
                    max={max}
                    ref={ref}
                    disabled={disabled}
                    value={value}
                    className={clsx(styles.slider, className)}
                >
                    <Track className={styles.slider__track}>
                        {Array.from({
                            length: max - min + 1,
                        })
                            .fill(undefined)
                            .map((_, index) => (
                                <div key={index} className={styles.slider__dot} />
                            ))}
                    </Track>
                    <Thumb className={styles.slider__thumb}>
                        <span className={styles.thumb__value}>{value?.[0] ?? defaultValue?.[0] ?? ''}</span>
                    </Thumb>
                </Root>
            </div>
        );
    }
);
Slider.displayName = 'Slider';
