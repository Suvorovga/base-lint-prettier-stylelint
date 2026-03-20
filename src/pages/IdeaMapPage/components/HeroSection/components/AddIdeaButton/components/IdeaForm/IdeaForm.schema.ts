import z from 'zod';

const optionSchema = z.object({
    id: z.string(),
    value: z.string(),
    label: z.string(),
});

export const schema = z.object({
    name: z.string().min(1, 'Обязательное поле'),
    idea_description: z.string().min(1, 'Обязательное поле'),
    idea_name: z.string().min(1, 'Обязательное поле'),

    idea_rubric: optionSchema.nullable().refine((val) => val !== null, { message: 'Выберите рубрику' }),

    map_coordinates: z
        .tuple([z.number(), z.number()])
        .nullable()
        .refine((val) => val !== null, { message: 'Необходимо выбрать точку на карте' }),

    success: z.boolean().refine((val) => val === true, {
        message: 'Подтвердите согласие на обработку персональных данных',
    }),
});
