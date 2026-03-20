import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import { routerNames } from './constants/router.names';

const LayoutLazy = lazy(() => import('@app/pages/Layout'));
const HomePageLazy = lazy(() => import('@app/pages/HomePage'));
const SurvayPageLazy = lazy(() => import('@app/pages/SurveyPage'));
const IdeaMapPageLazy = lazy(() => import('@app/pages/IdeaMapPage'));

export const Router = () => {
    return (
        <Suspense>
            <Routes>
                <Route element={<LayoutLazy />}>
                    <Route path={routerNames.HOME} element={<HomePageLazy />} />
                    <Route path={routerNames.SURVAY} element={<SurvayPageLazy />} />
                    <Route path={routerNames.IDEAMAP} element={<IdeaMapPageLazy />} />
                </Route>
            </Routes>
        </Suspense>
    );
};
