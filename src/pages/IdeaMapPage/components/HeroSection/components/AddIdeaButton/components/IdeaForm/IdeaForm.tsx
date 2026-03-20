import { useGetCategoriesAll } from '@app/api/queries/useGetCategoriesAll';
import { usePostIdea } from '@app/api/queries/usePostIdea';
import { Button, CheckboxButton, Input, PRIVACY_CONSTANTS } from '@app/common';
import { SelectField } from '@app/widgets';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm } from 'react-hook-form';

import { TemplateQuestion } from './components';
import { MapQuestion } from './components';
import type { FormDataIdea } from './IdeaForm.interface';
import styles from './IdeaForm.module.css';
import { schema } from './IdeaForm.schema';
import { ideaFormatApi } from './utils/ideaFormatApi';

const defaultValues = {
    name: '',
    idea_rubric: null,
    map_coordinates: null,
    idea_name: '',
    idea_description: '',
    success: false,
};

interface IdeaFormProps {
    handleCloseDialog: () => void;
}

export const IdeaForm = ({ handleCloseDialog }: IdeaFormProps) => {
    const { data: categories } = useGetCategoriesAll();

    const { mutate } = usePostIdea();

    const methods = useForm<FormDataIdea>({
        defaultValues: defaultValues,
        resolver: zodResolver(schema),
        mode: 'onChange',
    });

    const { register, handleSubmit, formState, reset } = methods;

    const onSubmit = (data: FormDataIdea) => {
        const result = ideaFormatApi(data);
        if (!result) return;
        mutate(result, {
            onSuccess: () => {
                reset(defaultValues);
                handleCloseDialog();
            },
        });
    };

    return (
        <div className={styles.idea__container}>
            <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <TemplateQuestion
                        title={'Шаг №1'}
                        title2={'Как к вам обращаться'}
                        errorMessage={formState.errors.name?.message}
                    >
                        <Input placeholder="Например: Иван" {...register('name')} />
                    </TemplateQuestion>

                    <TemplateQuestion
                        title={'Шаг №2'}
                        title2={'Выберите рубрику'}
                        description={'Определите тему вашей идеи, чтобы о ней узнали соответствующие специалисты'}
                        errorMessage={formState.errors.idea_rubric?.message}
                    >
                        <SelectField
                            name="idea_rubric"
                            placeholder="Выберите рубрику"
                            options={
                                categories?.data.items.map((item) => {
                                    return { id: item.uuid, value: item.title, label: item.title };
                                }) || []
                            }
                        />
                    </TemplateQuestion>

                    <TemplateQuestion
                        title={'Шаг №3'}
                        title2={'Поставьте точку на карте'}
                        description={
                            'Укажите точное место на карте, к которому относится ваша идея. Чем определеннее локация, тем эффективнее будут наши решения'
                        }
                        errorMessage={formState.errors.map_coordinates?.message}
                    >
                        <MapQuestion name="map_coordinates" />
                    </TemplateQuestion>

                    <TemplateQuestion
                        title={'Шаг №4'}
                        title2={'Назовите идею'}
                        description={
                            'Сформулируйте название идеи в 2-3 словах, в виде основного тезиса или названия объекта'
                        }
                        errorMessage={formState.errors.idea_name?.message}
                    >
                        <Input placeholder="Например: Критическая ситуация в парке" {...register('idea_name')} />
                    </TemplateQuestion>

                    <TemplateQuestion
                        title={'Шаг №5'}
                        title2={'Опишите идею'}
                        description={'Сформулируйте краткое описание идеи (макс. 255 символов)'}
                        errorMessage={formState.errors.idea_description?.message}
                    >
                        <Input placeholder="Например: В парке мало скамеек" {...register('idea_description')} />
                    </TemplateQuestion>

                    <TemplateQuestion errorMessage={formState.errors.success?.message}>
                        <CheckboxButton {...register('success')}>
                            Я ознакомлен с{' '}
                            <a href={PRIVACY_CONSTANTS.website.link} target="_blank" className={styles.link}>
                                Пользовательским соглашением сайта и сервисов государственного бюджетного учреждения
                                "Институт пространственного планирования Республики Татарстан"
                            </a>
                        </CheckboxButton>
                    </TemplateQuestion>

                    <div className={styles.button__section}>
                        <Button disabled={!formState.isValid}>Отправить идею</Button>
                    </div>
                </form>
            </FormProvider>
        </div>
    );
};
