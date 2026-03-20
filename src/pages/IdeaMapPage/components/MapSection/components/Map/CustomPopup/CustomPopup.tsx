import { queryKeys } from '@app/api/queries/queries.constants';
import { usePostAddLike } from '@app/api/queries/usePostAddLike';
import { queryClient } from '@app/api/queryClient';
import { getLocalStorageItem, setLocalStorageItem } from '@app/app/localStorage/localStorage';
import { Hearts } from '@app/assets/svg/Hearts';
import { type FC, useEffect, useState } from 'react';

import type { CustomPopupProps } from './CustomPopup.interface';
import styles from './CustomPopup.module.css';

export const CustomPopup: FC<CustomPopupProps> = ({ item }) => {
    const [isLiked, setIsLiked] = useState(false);

    const { mutate } = usePostAddLike({
        onSuccess: (response) => {
            if (response.status === 204) {
                queryClient.invalidateQueries({
                    queryKey: queryKeys.ideas.all(),
                });
                setIsLiked(true);

                const likes = getLocalStorageItem('likes');

                if (likes) {
                    if (!likes.includes(item.uuid)) {
                        setLocalStorageItem('likes', [...likes, item.uuid]);
                    }
                } else {
                    setLocalStorageItem('likes', [item.uuid]);
                }
            }
        },
    });

    useEffect(() => {
        const likes = getLocalStorageItem('likes');

        if (likes) {
            setIsLiked(likes.includes(item.uuid));
        }
    }, []);

    return (
        <div className={styles.popup__container}>
            <span className={styles.popup__title}>{item.title}</span>

            <div className={styles.popup__description}>{item.description}</div>

            <button disabled={isLiked} onClick={() => mutate({ uuid: item.uuid })} className={styles.button__like}>
                <Hearts className={isLiked ? styles.hearts : ''} />
                {item.likes}
            </button>
        </div>
    );
};
