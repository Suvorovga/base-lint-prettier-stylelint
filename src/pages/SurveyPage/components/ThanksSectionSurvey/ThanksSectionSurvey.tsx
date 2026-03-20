import { routerUrls } from '@app/app/router/constants/router.urls';
import { ThanksSection } from '@app/widgets/ThanksSection';

export const ThanksSectionSurvey = () => {
    const handleClick = () => {
        window.location.href = routerUrls.getIdeaMapPageUrl();
    };
    return <ThanksSection buttonLabel="Перейти к карте идей" handleClick={handleClick} />;
};
