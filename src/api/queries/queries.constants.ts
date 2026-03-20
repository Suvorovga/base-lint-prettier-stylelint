export const queryKeys = {
    template: {
        get: (uuid: string) => ['template', uuid],
    },

    questionnaires: {
        all: () => ['questionnaires', 'all'],
        one: (uuid: string) => ['questionnaires', 'one', uuid],
    },

    ideas: {
        all: () => ['ideas', 'all'],
        postAddLike: (uuid: string) => ['ideas', 'add_like', uuid],
    },

    categories: {
        all: () => ['ideas', 'categories', 'all'],
    },
};

export const endpoints = {
    template: {
        get: (uuid: string) => `template/${uuid}`,
        post: (uuid: string) => `template/${uuid}`,
        put: (uuid: string) => `template/update/${uuid}`,
        delete: (uuid: string) => `template/delete/${uuid}`,
    },

    questionnaires: {
        all: () => 'questionnaires/all',
        one: (uuid: string) => `questionnaires/one/${uuid}`,
        postQuestionnaires: (uuid: string) => `questionnaires/${uuid}`,
    },

    ideas: {
        all: () => 'ideas/all',
        postAddLike: (uuid: string) => `ideas/add_like/${uuid}`,
        postIdea: () => `ideas/add_idea`,
    },

    categories: {
        all: () => 'ideas/categories/all',
    },
};

export const STALE_TIME = 5 * 60 * 1000;
