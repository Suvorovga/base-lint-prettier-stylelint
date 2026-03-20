export interface IdeaRubric {
    id: string;
    value: string;
    label: string;
}

export interface FormDataIdea {
    name: string;
    idea_rubric: IdeaRubric | null;
    map_coordinates: [number, number] | null;
    idea_name: string;
    idea_description: string;
    success: boolean;
}

export type FormDataIdeaRequired = {
    [K in keyof FormDataIdea]: NonNullable<FormDataIdea[K]>;
};
