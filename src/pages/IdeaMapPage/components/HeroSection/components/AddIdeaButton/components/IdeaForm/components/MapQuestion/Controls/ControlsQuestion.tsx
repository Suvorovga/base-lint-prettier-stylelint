import { Navigate, ZoomIn, ZoomOut } from '@app/assets/svg';
import { MAP_CONSTANTS } from '@app/pages/IdeaMapPage/components/MapSection/components/Map/Map.constants';
import { useMap } from 'react-leaflet';

import styles from './ControlsQuestion.module.css';

export const ControlsQuestion = () => {
    const map = useMap();

    return (
        <div className={styles.controls__container} id="controls-question-idea-form">
            <button className={styles.control} onClick={() => map.zoomIn()} type="button">
                <ZoomIn />
            </button>
            <button className={styles.control} onClick={() => map.zoomOut()} type="button">
                <ZoomOut />
            </button>
            <button
                className={styles.control}
                onClick={() => map.flyTo(MAP_CONSTANTS.mapCenter, MAP_CONSTANTS.mapZoom)}
                type="button"
            >
                <Navigate />
            </button>
        </div>
    );
};
