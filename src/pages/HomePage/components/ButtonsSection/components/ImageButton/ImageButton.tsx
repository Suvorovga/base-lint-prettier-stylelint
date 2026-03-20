import type { FC } from 'react';
import { NavLink } from 'react-router-dom';

import type { ImageButtonProps } from './ImageButton.interface';
import styles from './ImageButton.module.css';

export const ImageButton: FC<ImageButtonProps> = ({ image, title, link }) => {
    return (
        <NavLink
            reloadDocument
            style={{ backgroundImage: `url(${image})` }}
            className={styles.link__container}
            to={link}
        >
            <span className={styles.link__title}>{title}</span>
        </NavLink>
    );
};
