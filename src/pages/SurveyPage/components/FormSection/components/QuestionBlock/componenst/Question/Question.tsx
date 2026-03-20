import type { QuestionType } from '@app/api/queries/useGetQuestionnairesOne/useGetQuestionnairesOne.interface';

import { DynamicQuestion } from './DynamicQuestion';
import styles from './Question.module.css';

interface QuestionProps {
    item: QuestionType;
    blockUuid: string;
}

export const Question = ({ item, blockUuid: blockUuid }: QuestionProps) => {
    return (
        <div className={styles.question}>
            <DynamicQuestion item={item} blockUuid={blockUuid} />
        </div>
    );
};
