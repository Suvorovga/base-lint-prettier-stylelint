import { ArrowUp } from '@app/assets/svg';
import { Footer, Header } from '@app/widgets';
import clsx from 'clsx';
import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';

import styles from './Layout.module.css';

const Layout = () => {
    const [triggered, setTriggered] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;

            setTriggered(scrolled >= 10);
        };

        window.addEventListener('scroll', handleScroll);

        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <>
            <Header />
            <Outlet />
            <Footer />

            <button
                onClick={() =>
                    window.scrollTo({
                        top: 0,
                        left: 0,
                        behavior: 'smooth',
                    })
                }
                className={clsx(styles.arrow__button, triggered && styles.arrow__button__active)}
            >
                <ArrowUp />
            </button>
        </>
    );
};

export default Layout;
