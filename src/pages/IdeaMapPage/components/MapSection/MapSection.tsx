import { useGetCategoriesAll } from '@app/api/queries/useGetCategoriesAll';
import { useGetIdeasAll } from '@app/api/queries/useGetIdeasAll';
import { useWindowSize } from '@app/common';
import { Select, type SelectOption } from '@app/common/ui/Select';
import clsx from 'clsx';
import { useEffect, useMemo, useState } from 'react';

import { Map } from './components';
import type { MapItem } from './components/Map/Map.interface';
import styles from './MapSection.module.css';

export const MapSection = () => {
    const { width } = useWindowSize();
    const isWidthLess768 = width <= 768;

    const { data: categories } = useGetCategoriesAll();
    const { data: ideas } = useGetIdeasAll();

    const [mapItems, setMapItems] = useState<MapItem[]>([]);
    const [filter, setFilter] = useState('');

    useEffect(() => {
        if (ideas && categories) {
            const transformed = ideas.data.items.map((item) => {
                return {
                    uuid: item.uuid,
                    color: categories.data.items.find((it) => it.uuid === item.category_uuid)?.color || 'green',
                    lat: item.lat,
                    lng: item.lng,
                    title: item.title,
                    description: item.description,
                    likes: item.likes,
                };
            });

            setMapItems(transformed);
        }
    }, [categories, ideas]);

    const filteredItems = useMemo(() => {
        if (!filter || !mapItems.length) return mapItems;
        return mapItems.filter((item) => item.color === filter);
    }, [filter, mapItems]);

    const handleSelectChange = (value: string | SelectOption) => {
        let categoryId: string;

        if (typeof value === 'string') {
            categoryId = value;
        } else {
            categoryId = value.id;
        }

        const selectedCategory = categories?.data.items.find((item) => item.uuid === categoryId);
        setFilter(selectedCategory?.color || '');
    };

    if (categories && ideas)
        return (
            <section className={clsx('container', styles.map__section)}>
                {isWidthLess768 ? (
                    <Select
                        variant={'primary'}
                        placeholder="Фильтр категории идей"
                        onChange={handleSelectChange}
                        options={categories.data.items.map((item) => {
                            return { id: item.uuid, value: item.uuid, label: item.title };
                        })}
                    />
                ) : (
                    <div className={styles.ideas__container}>
                        <span className={styles.ideas__title}>Категории идей</span>
                        <div className={styles.ideas}>
                            {categories.data.items.map((item) => (
                                <button
                                    onClick={() => setFilter(item.color)}
                                    key={item.uuid}
                                    className={styles.idea__container}
                                >
                                    <span
                                        className={styles.idea__circle}
                                        style={{ backgroundColor: item.color }}
                                    ></span>
                                    <span className={styles.idea__description}>{item.title}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                <Map items={filteredItems} />
            </section>
        );
};
