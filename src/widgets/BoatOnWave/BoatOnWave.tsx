import { Boat, Wave } from '@app/assets/svg';

import styles from './BoatOnWave.module.css';

export const BoatOnWave = () => {
    return (
        <div className={styles.boat_on_wave__container}>
            <div className={styles.boat__container}>
                <Boat className={styles.boat} />
            </div>
            <Wave />
        </div>
    );
};
