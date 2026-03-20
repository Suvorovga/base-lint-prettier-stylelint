import { routerUrls } from '@app/app/router/constants/router.urls';
import { CloseIconWhite, LogoIcon } from '@app/assets/svg';
import { PRIVACY_CONSTANTS, useLockBodyScroll, useScrollToElement, useWindowSize } from '@app/common';
import clsx from 'clsx';
import { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';

import styles from './Header.module.css';

export const Header = () => {
    const pathName = useLocation().pathname;
    const navigate = useNavigate();
    const isHomePage = pathName === '/';
    const { scrollToElement } = useScrollToElement();

    const { width } = useWindowSize();
    const isWidthLess768 = width <= 768;

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    useLockBodyScroll({ shouldLock: isMenuOpen });

    const onCloseMenu = () => {
        setIsMenuOpen(false);
    };

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string): void => {
        e.preventDefault();

        if (isWidthLess768) {
            onCloseMenu();

            setTimeout(() => {
                if (sectionId === 'footer') {
                    scrollToElement(sectionId);
                } else {
                    if (isHomePage) {
                        scrollToElement(sectionId);
                    } else {
                        navigate(routerUrls.getHomePageUrl(), {
                            state: { scrollTo: sectionId },
                        });
                    }
                }
            }, 300);
        } else {
            onCloseMenu();

            if (sectionId === 'footer') {
                scrollToElement(sectionId);
            } else {
                if (isHomePage) {
                    scrollToElement(sectionId);
                } else {
                    navigate(routerUrls.getHomePageUrl(), {
                        state: { scrollTo: sectionId },
                    });
                }
            }
        }
    };

    return (
        <header className={clsx('container', styles.header, isHomePage && styles.header__home)}>
            <div
                className={clsx(
                    styles.header__container,
                    !isHomePage && styles.header__border,
                    isWidthLess768 && styles.header_adaptive
                )}
            >
                {isWidthLess768 && (
                    <button
                        className={clsx(styles.header__menu__button, isHomePage && styles.header__menu__button_home)}
                        onClick={() => setIsMenuOpen(true)}
                    >
                        меню
                    </button>
                )}

                <div
                    className={clsx(
                        !isWidthLess768 ? styles.navigation__container : styles.navigation__container_adaptive,
                        isMenuOpen && styles.active
                    )}
                >
                    {isWidthLess768 && (
                        <CloseIconWhite className={styles.header__close__button} onClick={onCloseMenu} />
                    )}

                    <NavLink onClick={onCloseMenu} to={routerUrls.getHomePageUrl()}>
                        <LogoIcon color={isWidthLess768 ? 'white' : undefined} />
                    </NavLink>

                    <nav>
                        <ul
                            className={clsx(
                                styles.header__nav__list,
                                isHomePage && !isWidthLess768 && styles.header__nav__list_home,
                                isWidthLess768 && styles.header__nav__list_adaptive
                            )}
                        >
                            <li onClick={onCloseMenu}>
                                <NavLink
                                    className={({ isActive }) =>
                                        clsx(styles.header__nav__item, isActive && styles.header__nav__item_active)
                                    }
                                    to={routerUrls.getHomePageUrl()}
                                >
                                    главная
                                </NavLink>
                            </li>

                            <li onClick={onCloseMenu}>
                                <NavLink
                                    onClick={(e) => scrollToSection(e, 'about')}
                                    to={'#'}
                                    className={styles.header__nav__item}
                                >
                                    о нас
                                </NavLink>
                            </li>

                            <li onClick={onCloseMenu}>
                                <NavLink
                                    className={({ isActive }) =>
                                        clsx(styles.header__nav__item, isActive && styles.header__nav__item_active)
                                    }
                                    to={routerUrls.getIdeaMapPageUrl()}
                                >
                                    карта идей
                                </NavLink>
                            </li>

                            <li onClick={onCloseMenu}>
                                <NavLink
                                    className={({ isActive }) =>
                                        clsx(styles.header__nav__item, isActive && styles.header__nav__item_active)
                                    }
                                    to={routerUrls.getSurvayPageUrl()}
                                >
                                    опрос
                                </NavLink>
                            </li>

                            <li onClick={onCloseMenu}>
                                <NavLink
                                    onClick={(e) => scrollToSection(e, 'footer')}
                                    to={'#'}
                                    className={styles.header__nav__item}
                                >
                                    контакты
                                </NavLink>
                            </li>
                        </ul>
                    </nav>

                    {isWidthLess768 && (
                        <div className={styles.privacy__container}>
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
        </header>
    );
};
