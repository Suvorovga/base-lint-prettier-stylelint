import { routerUrls } from '@app/app/router/constants/router.urls';
import mapIdea from '@app/assets/images/mapIdeaButton.png';
import survay from '@app/assets/images/surveyButton.png';
import clsx from 'clsx';

import styles from './ButtonsSection.module.css';
import { ImageButton } from './components';

export const ButtonsSection = () => {
    return (
        <section id="improve" className={clsx('container', styles.buttons__section)}>
            <span className={styles.buttons__title}>
                При разработке концепции развития (мастер-плана) мы хотим понять, как вы живете и, что хотите улучшить.
                Оставляйте идеи на карте и проходите опрос.
            </span>
            <div className={styles.buttons__container}>
                <ImageButton title="КАРТА ИДЕЙ" link={routerUrls.getIdeaMapPageUrl()} image={mapIdea} />
                <ImageButton title="ОПРОС" link={routerUrls.getSurvayPageUrl()} image={survay} />
            </div>
        </section>
    );
};
