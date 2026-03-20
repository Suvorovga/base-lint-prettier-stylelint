import type { PostIdeaCredentials } from '@app/api/queries/usePostIdea/usePostIdea.interface';

import type { FormDataIdea, FormDataIdeaRequired } from '../IdeaForm.interface';

const isValidData = (data: FormDataIdea): data is FormDataIdeaRequired => {
    return data.idea_rubric !== null && data.map_coordinates !== null;
};

export const ideaFormatApi = (data: FormDataIdea): PostIdeaCredentials | undefined => {
    if (isValidData(data)) {
        const result = {
            category_uuid: data.idea_rubric?.id || '',
            title: data.idea_name,
            description: data.idea_description,
            lat: data?.map_coordinates?.[0],
            lng: data?.map_coordinates?.[1],
            username: data.name,
        };
        return result;
    }
};
