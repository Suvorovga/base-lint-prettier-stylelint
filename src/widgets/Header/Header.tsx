import { LogoIcon, SvgSprite } from '@app/assets/svg';
import { useLockBodyScroll, useWindowSize } from '@app/common';
import { routerUrls } from '@app/router/constants/router.urls';
import clsx from 'clsx';
import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

import styles from './Header.module.css';

export const Header = () => {
    const pathName = useLocation().pathname;
    const isHomePage = pathName === '/';

    const { width } = useWindowSize();
    const isWidthLess768 = width <= 768;

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    useLockBodyScroll({ shouldLock: isMenuOpen });

    const onCloseMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <header className={clsx('container', styles.header)}>
            <div
                className={clsx(
                    styles.header__container,
                    !isHomePage && styles.header__border,
                    isWidthLess768 && styles.header_adaptive
                )}
            >
                {isWidthLess768 && (
                    <button className={styles.header__menu__button} onClick={() => setIsMenuOpen(true)}>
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
                        <SvgSprite
                            className={styles.header__close__button}
                            name="close-icon-white"
                            onClick={onCloseMenu}
                        />
                    )}

                    <NavLink onClick={onCloseMenu} to={routerUrls.getHomePageUrl()}>
                        <LogoIcon color={isWidthLess768 ? 'white' : undefined} />
                    </NavLink>

                    <nav>
                        <ul
                            className={clsx(
                                styles.header__navList,
                                isHomePage && !isWidthLess768 && styles.header__navlist_home,
                                isWidthLess768 && styles.header__navlist_adaptive
                            )}
                        >
                            <li onClick={onCloseMenu} className={styles.header__navItem}>
                                <button>о нас</button>
                            </li>
                            <li onClick={onCloseMenu} className={styles.header__navItem}>
                                <NavLink to={routerUrls.getIdeaMapPageUrl()}>карта идей</NavLink>
                            </li>
                            <li onClick={onCloseMenu} className={styles.header__navItem}>
                                <NavLink to={routerUrls.getSurvayPageUrl()}>опрос</NavLink>
                            </li>
                            <li onClick={onCloseMenu} className={styles.header__navItem}>
                                <button>контакты</button>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
    );
};
