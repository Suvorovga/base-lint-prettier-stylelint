import styles from './TemplateQuestion.module.css';

interface TemplateQuestionProps {
    title?: string;
    title2?: string;
    description?: string;
    children?: React.ReactNode;
    errorMessage?: string;
}
export const TemplateQuestion = ({ title, title2, description, children, errorMessage }: TemplateQuestionProps) => {
    return (
        <div className={styles.idea__quest__container}>
            {title && <p className={styles.quest__title}>{title}</p>}
            {title2 && <p className={styles.quest__title}>{title2}</p>}
            {description && <p className={styles.quest__description}>{description}</p>}
            {children}

            <p className={styles.textError}>{errorMessage}</p>
        </div>
    );
};
