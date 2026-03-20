import { LogoIcon } from '@app/assets/svg';
import { Button, useScrollToElement, useWindowSize } from '@app/common';
import clsx from 'clsx';

import styles from './HeroSection.module.css';

export const HeroSection = () => {
    const { width } = useWindowSize();
    const isWidthLess768 = width <= 768;

    const { scrollToElement } = useScrollToElement();

    const onClick = () => {
        scrollToElement('improve');
    };

    return (
        <section className={styles.hero__section}>
            <div className={clsx('container', styles.hero__helper)}>
                {isWidthLess768 && <LogoIcon color={'white'} />}
                <div className={styles.hero__titles__container}>
                    <h1 className={styles.hero__title1}>ГОРОД ЛАИШЕВО</h1>
                    <span className={styles.hero__title2}>ПОИСК ИДЕЙ</span>
                    <span className={styles.hero__title3}>ДЛЯ КОНЦЕПЦИИ РАЗВИТИЯ</span>
                    <div className={styles.hero__title4__container}>
                        <span className={styles.hero__title4}>Примите участие в развитии города Лаишево:</span>
                        <span className={styles.hero__title4}>
                            поставьте метку с пожеланиями на карте идей и пройдите опрос.
                        </span>
                        <span className={styles.hero__title4}>Город сделают удобнее - с вашей подсказкой</span>
                    </div>
                </div>
                <Button onClick={onClick} className={styles.hero__button}>
                    УЛУЧШИТЬ ЛАИШЕВО
                </Button>
            </div>
        </section>
    );
};
