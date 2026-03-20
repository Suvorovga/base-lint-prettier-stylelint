import { routerUrls } from '@app/app/router/constants/router.urls';

import { HeroSection, MapSection } from './components';
import { ThanksSection } from './components/ThanksSection';

const IdeaMapPage = () => {
    const handleClick = () => {
        window.location.href = routerUrls.getSurvayPageUrl();
    };

    return (
        <main>
            <HeroSection />
            <MapSection />
            <ThanksSection buttonLabel="ПЕРЕЙТИ К ОПРОСУ" handleClick={handleClick} />
        </main>
    );
};

export default IdeaMapPage;
