import { useGetQuestionnaires } from '@app/api/queries/useGetQuestionnaires';

import { FormSection, ThanksSectionSurvey } from './components';
import { HeroSection } from './components/HeroSection';

const SurvayPage = () => {
    const { data, isSuccess } = useGetQuestionnaires();
    return (
        <main>
            <HeroSection />
            {isSuccess &&
                data?.data.items.map((item) => {
                    return <FormSection uuidForm={item.uuid} key={item.uuid} />;
                })}
            <ThanksSectionSurvey />
        </main>
    );
};

export default SurvayPage;
