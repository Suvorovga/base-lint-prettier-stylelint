import imgggg from '@app/assets/images/survey.jpeg';
import { LogoIcon } from '@app/assets/svg';
import { Button, useScrollToElement, useWindowSize } from '@app/common';
import { BoatOnWave } from '@app/widgets';
import clsx from 'clsx';

import styles from './HeroSection.module.css';

export const HeroSection = () => {
    const { width } = useWindowSize();
    const isWidthLess768 = width <= 768;

    const { scrollToElement } = useScrollToElement();

    const handleClick = () => {
        scrollToElement('form-section');
    };

    const buttonSurvay = (
        <Button className={styles.hero__button} onClick={handleClick}>
            ПРОЙТИ ОПРОС
        </Button>
    );

    return (
        <section className={styles.hero__section}>
            <div className={clsx('container', styles.hero__helper)}>
                {isWidthLess768 && <LogoIcon />}
                <div className={styles.hero__title__container}>
                    <h1 className={styles.title}>ОПРОС</h1>
                    {!isWidthLess768 && buttonSurvay}
                </div>
                {!isWidthLess768 && <BoatOnWave />}
                <div className={styles.hero__description__container}>
                    <p className={styles.hero__description}>
                        Нам важно узнать, как вы живёте в Лаишево. Анкета анонимна, время прохождения не больше 10 минут
                    </p>
                    <h3 className={styles.hero__description__title}>6 блоков по несколько вопросов</h3>
                    <p className={clsx(styles.hero__description, styles.hero__description_2)}>
                        Без лишнего - только то, что поможет запланировать изменения
                    </p>
                </div>
                {isWidthLess768 && buttonSurvay}
            </div>
            {!isWidthLess768 && <img src={imgggg} alt="Изображение страницы опроса" className={styles.hero__img} />}
            <div className={styles.hero__boat}>{isWidthLess768 && <BoatOnWave />}</div>
        </section>
    );
};
