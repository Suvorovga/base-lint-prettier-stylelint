import { Navigate, ZoomIn, ZoomOut } from '@app/assets/svg';
import { Collapse, Expand } from '@app/assets/svg/FullScreen';
import { useLockBodyScroll } from '@app/common';
import { useState } from 'react';
import { useMap } from 'react-leaflet';

import { MAP_CONSTANTS } from '../Map.constants';
import styles from './Controls.module.css';

export const Controls = () => {
    const map = useMap();

    const [fullscreen, setFullscreen] = useState<boolean>(false);

    useLockBodyScroll({ shouldLock: fullscreen });

    const onFullscreenToggle = () => {
        const mapRoot = document.getElementById('map-root-page');

        if (mapRoot) {
            if (fullscreen) {
                mapRoot.removeAttribute('data-fullscreen');
            } else {
                mapRoot.setAttribute('data-fullscreen', '');
            }

            map.invalidateSize();
        }

        setFullscreen((prev) => !prev);
    };

    return (
        <div className={styles.controls__container}>
            <button className={styles.control} onClick={() => map.zoomIn()}>
                <ZoomIn />
            </button>
            <button className={styles.control} onClick={() => map.zoomOut()}>
                <ZoomOut />
            </button>
            <button
                className={styles.control}
                onClick={() => map.flyTo(MAP_CONSTANTS.mapCenter, MAP_CONSTANTS.mapZoom)}
            >
                <Navigate />
            </button>
            <button className={styles.control} onClick={onFullscreenToggle}>
                {fullscreen ? <Collapse /> : <Expand />}
            </button>
        </div>
    );
};
