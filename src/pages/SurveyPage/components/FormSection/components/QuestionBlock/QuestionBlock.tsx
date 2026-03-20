// import type { Block, Question as QuestionType } from '@app/features';
import type {
    Block,
    QuestionType as QuestionType,
} from '@app/api/queries/useGetQuestionnairesOne/useGetQuestionnairesOne.interface';
import { QuestionsProgressBar } from '@app/widgets';

import { Question } from './componenst/Question/Question';
import styles from './QuestionBlock.module.css';

interface QuestionBlockProps {
    block: Block;
    questions: QuestionType[];
    countBlock: number;
}

export const QuestionBlock = ({ block, questions, countBlock }: QuestionBlockProps) => {
    return (
        <div className={styles.block__section}>
            <div className={styles.progress__bar__section}>
                <QuestionsProgressBar
                    title={`БЛОК ${block.number}/${countBlock}. ${block.title}`}
                    percent={(block.number / countBlock) * 100}
                    description={block.description}
                />
            </div>
            <div className={styles.questions}>
                {questions.map((item) => {
                    return <Question key={item.uuid} item={item} blockUuid={block.uuid} />;
                })}
            </div>
        </div>
    );
};
