import { routerNames } from './router.names';

export const routerUrls = {
    // url главной страницы
    getHomePageUrl: () => routerNames.HOME,
    // url страницы опроса
    getSurvayPageUrl: () => routerNames.SURVAY,
    // url страницы карты идей
    getIdeaMapPageUrl: () => routerNames.IDEAMAP,
};
