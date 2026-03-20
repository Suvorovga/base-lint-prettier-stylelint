import { LogoIcon } from '@app/assets/svg';
import { useWindowSize } from '@app/common';
import { BoatOnWave } from '@app/widgets';
import clsx from 'clsx';

import { AddIdeaButton } from './components';
import styles from './HeroSection.module.css';

export const HeroSection = () => {
    const { width } = useWindowSize();
    const isWidthLess768 = width <= 768;

    return (
        <section className={styles.hero__section}>
            <div className={clsx('container', styles.hero__helper)}>
                {isWidthLess768 && <LogoIcon />}
                <div className={styles.hero__title__container}>
                    <h1 className={styles.title}>КАРТА ИДЕЙ</h1>
                    {!isWidthLess768 && <AddIdeaButton />}
                </div>
                {!isWidthLess768 && <BoatOnWave />}
                <div className={styles.hero__description__container}>
                    <p className={styles.hero__description}>
                        С помощью карты идей вы можете сообщить нам о том, что вам кажется важным: например, «поставить
                        урну», «добавить освещение», «сделать нормальный спуск». Можно поддерживать чужие идеи, ставя
                        лайк.{' '}
                    </p>
                    <div className={styles.description__cards__container}>
                        <div className={clsx(styles.description__card, styles.description__card1)}>
                            <span className={styles.card__number}>1</span>
                            <span className={styles.card__text}>Нажмите "ДОБАВИТЬ ИДЕЮ"</span>
                        </div>
                        <div className={clsx(styles.description__card, styles.description__card2)}>
                            <span className={styles.card__number}>2</span>
                            <span className={styles.card__text}>
                                Заполните всплывающую форму, выберете категорию идеи, укажите точку на карте
                            </span>
                        </div>
                        <div className={clsx(styles.description__card, styles.description__card3)}>
                            <span className={styles.card__number}>3</span>
                            <span className={styles.card__text}>
                                Делитесь мыслями и поддерживайте чужие предложения
                            </span>
                        </div>
                    </div>
                </div>
                {isWidthLess768 && <AddIdeaButton />}
            </div>
            <div className={styles.hero__boat}>{isWidthLess768 && <BoatOnWave />}</div>
        </section>
    );
};
