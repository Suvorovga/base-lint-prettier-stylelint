import { Boat } from '@app/assets/svg';
import { useIsElementVisible } from '@app/common';
import clsx from 'clsx';
import { type FC } from 'react';

import type { QuestionsProgressBarProps } from './QuestionsProgressBar.interface';
import styles from './QuestionsProgressBar.module.css';

export const QuestionsProgressBar: FC<QuestionsProgressBarProps> = ({ percent = 100, title, description }) => {
    const { isVisible, elementRef } = useIsElementVisible<HTMLDivElement>();

    return (
        <div className={styles.progress__main__container}>
            <span className={styles.progress__title} style={{ left: `${percent + 1}%` }}>
                {title}
            </span>
            <div ref={elementRef} className={styles.progress__container}>
                <div
                    className={clsx(styles.progress__fill, isVisible && styles.progress__fill__active)}
                    style={{ width: `${percent}%` }}
                >
                    <Boat fill="white" className={styles.progress__boat} />
                </div>
            </div>
            <span className={styles.progress__description}>{description}</span>
        </div>
    );
};
