import clsx from 'clsx';

import styles from './FormTemplat.module.css';
import type { FormTemplateProps } from './FormTemplate.interface';

export const FormTemplate = ({ children, title, count, description, error }: FormTemplateProps) => {
    return (
        <div className={clsx(styles.form__template__container, error && styles.form__template__container__error)}>
            {description && <p className={styles.form__template__description}>{description}</p>}
            <div
                className={clsx(
                    styles.form__template__title_section,
                    error && styles.form__template__title_section__error
                )}
            >
                <h2 className={styles.form__template__title}>
                    <span>{count}. </span>
                    {title}
                </h2>
            </div>
            <div className={styles.form__template__child_section}>
                {error && <h3 className={styles.form__template__error}>{error}</h3>}
                {children}
            </div>
        </div>
    );
};
