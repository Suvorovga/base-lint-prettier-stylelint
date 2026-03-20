import { LogoRT } from '@app/assets/svg';
import { LogoDepartment } from '@app/assets/svg/LogoDepartment/LogoDepartment';
import { LogoIPP } from '@app/assets/svg/LogoIPP';
import { PRIVACY_CONSTANTS, useWindowSize } from '@app/common';
import clsx from 'clsx';
import { NavLink } from 'react-router-dom';

import styles from './Footer.module.css';

export const Footer = () => {
    const { width } = useWindowSize();
    const isWidthLess1280 = width <= 1280;
    const isWidthLess768 = width <= 768;

    const iconSize = () => {
        if (isWidthLess1280 && !isWidthLess768) {
            return 64;
        } else if (isWidthLess768) {
            return 42;
        } else return 86;
    };

    return (
        <footer id="footer">
            <span className={styles.mail__description}>
                Если у вас возникнут вопросы или дополнительные предложения, пожалуйста, свяжитесь с нами{' '}
            </span>
            <span className={styles.mail__title}>LAISHEVO.IPP@TATAR.RU</span>
            <div className={styles.footer}>
                <div className={clsx('container', styles.footer__container)}>
                    <div className={styles.footer__container_top}>
                        <div className={styles.footer__container_left}>
                            <LogoRT width={iconSize()} height={iconSize()} />
                            <LogoIPP width={iconSize()} height={iconSize()} />
                            <LogoDepartment width={iconSize()} height={iconSize()} />
                        </div>

                        <ul className={styles.footer__container_right}>
                            <li>
                                <span className={styles.title}>Приемная: </span>
                                <a href="tel:+78432228475,6" className={styles.description}>
                                    +7 (843) 222-84-75, доб. 6
                                </a>
                            </li>
                            <li>
                                <span className={styles.title}>Канцелярия: </span>
                                <a href="tel:+78432228475,4" className={styles.description}>
                                    +7 (843) 222-84-75, доб. 4
                                </a>
                            </li>
                            <li>
                                <span className={styles.title}>Адрес: </span>
                                <a
                                    target="_blanc"
                                    href="https://yandex.ru/maps/?text=Казань, Кремлевская набережная, 3"
                                    className={styles.description}
                                >
                                    г. Казань, ул. Кремлёвская Набережная, д. 3
                                </a>
                            </li>
                            <li>
                                <span className={styles.title}>Адрес электронной почты: </span>
                                <a href="mailto:Laishevo.ipp@tatar.ru" className={styles.description}>
                                    Laishevo.ipp@tatar.ru
                                </a>
                            </li>
                        </ul>
                    </div>

                    {!isWidthLess768 && (
                        <div className={styles.footer__container_bottom}>
                            <NavLink className={styles.privacy__link} to={PRIVACY_CONSTANTS.ipp.link}>
                                {PRIVACY_CONSTANTS.ipp.text}
                            </NavLink>
                            <NavLink className={styles.privacy__link} to={PRIVACY_CONSTANTS.website.link}>
                                {PRIVACY_CONSTANTS.website.text}
                            </NavLink>
                        </div>
                    )}
                </div>
            </div>
        </footer>
    );
};
