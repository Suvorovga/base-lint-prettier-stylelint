import knowledgeImage from '@app/assets/images/knowledge.png';
import routeImage from '@app/assets/images/route.png';
import supportImage from '@app/assets/images/technical-support.png';
import { Button } from '@app/common';
import clsx from 'clsx';

import { Card } from './components/Card';
import { Separator } from './components/Separator';
import styles from './ThanksSection.module.css';

interface ThanksSectionProps {
    handleClick: () => void;
    buttonLabel: string;
}

export const ThanksSection = ({ handleClick, buttonLabel }: ThanksSectionProps) => {
    return (
        <section className={styles.thanks__section}>
            <div className={clsx('container', styles.thanks__helper)}>
                <div className={styles.thanks__title__container}>
                    <h2 className={styles.title}>Спасибо!</h2>
                    <div>
                        <p className={styles.thanks__description}>Вы помогаете сделать Лаишево лучше</p>
                        <p className={styles.thanks__description}>Делитесь ссылкой с соседями и друзьями</p>
                    </div>
                </div>

                <div className={styles.thanks__shema__container}>
                    <Card
                        imgurl={supportImage}
                        text="Вы прошли опрос по оценки качества городской среды и транспортного обслуживания"
                    />
                    <Separator />
                    <Card
                        imgurl={knowledgeImage}
                        text="Разработчики мастер-плана рассмотрят и проанализируют полученные результаты"
                    />
                    <Separator />
                    <Card imgurl={routeImage} text="Ваша оценка ляжет в основу первоочередных мероприятий" />
                </div>

                <div className={styles.button__section}>
                    <Button className={styles.thanks__button} onClick={handleClick}>
                        {buttonLabel}
                    </Button>
                </div>
            </div>
        </section>
    );
};
