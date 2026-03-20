import knowledgeImage from '@app/assets/images/knowledge.png';
import mapImage from '@app/assets/images/map.png';
import { BoatOnWave } from '@app/widgets';
import clsx from 'clsx';

import styles from './DescriptionSection.module.css';

export const DescriptionSection = () => {
    return (
        <section id="about" className={clsx('container', styles.description__section)}>
            <div className={styles.description__container}>
                <div className={styles.description__container_left}>
                    <span className={styles.description__title1}>Мы</span>
                    <span className={styles.description__title2}>
                        ИНСТИТУТ ПРОСТРАНСТВЕННОГО ПЛАНИРОВАНИЯ РЕСПУБЛИКИ ТАТАРСТАН
                    </span>
                    <span className={styles.description__title3}>разрабатываем концепцию развития города Лаишево</span>
                </div>
                <div className={styles.description__container_right}>
                    <div className={styles.description__card}>
                        <img className={styles.container_right__image} src={mapImage} alt="Карта" />
                        <span className={styles.description__card_text}>
                            <strong>Концепция развития до 2050 года (мастер-план)</strong> — это стратегия развития
                            города на годы вперед. Она создается, чтобы жизнь в Лаишево становилась комфортнее
                        </span>
                    </div>
                    <div className={styles.description__card}>
                        <img className={styles.container_right__image} src={knowledgeImage} alt="Идея" />
                        <span className={styles.description__card_text}>
                            <strong>Ваши идеи и оценки</strong> — важный источник информации, который ляжет в основу
                            реального проекта
                        </span>
                    </div>
                </div>
            </div>

            <BoatOnWave />
        </section>
    );
};
