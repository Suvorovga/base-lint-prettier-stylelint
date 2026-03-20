export const mockSurveyData = [
    // БЛОК 1/6. Несколько слов о вас
    {
        block: {
            uuid: 'block-1-8f7d3e2a-1b5c-4a6d-9e8f-2c3b4a5d6e7f',
            number: 1,
            name: 'Несколько слов о вас',
            description:
                'Эти вопросы помогут нам понять, для кого создается городская среда и какие потребности у разных групп жителей.',
        },
        questions: [
            {
                uuid: 'q-1-1-a1b2c3d4-e5f6-4a5b-8c7d-9e0f1a2b3c4d',
                number: 1,
                question: 'Ваш пол',
                description: null,
                answers: {
                    radio: {
                        allowed: true,
                        options: [
                            { uuid: 'opt-1-1-1-abc123', value: 'Мужской' },
                            { uuid: 'opt-1-1-2-def456', value: 'Женский' },
                            { uuid: 'opt-1-1-3-ghi789', value: 'Не указано' },
                        ],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: false,
                        options: null,
                    },
                },
            },
            {
                uuid: 'q-1-2-b2c3d4e5-f6a7-5b6c-9d8e-0f1a2b3c4d5e',
                number: 2,
                question: 'Ваш возраст',
                description: null,
                answers: {
                    radio: {
                        allowed: true,
                        options: [
                            { uuid: 'opt-1-2-1-jkl012', value: '0-15' },
                            { uuid: 'opt-1-2-2-mno345', value: '16-25' },
                            { uuid: 'opt-1-2-3-pqr678', value: '26-35' },
                            { uuid: 'opt-1-2-4-stu901', value: '36-50' },
                            { uuid: 'opt-1-2-5-vwx234', value: '51-65' },
                            { uuid: 'opt-1-2-6-yz5678', value: '65+' },
                        ],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: true,
                        options: {
                            max_size: 100,
                            placeholder: 'Другой вариант',
                        },
                    },
                },
            },
            {
                uuid: 'q-1-3-c3d4e5f6-a7b8-6c7d-0e9f-1a2b3c4d5e6f',
                number: 3,
                question: 'Род деятельности',
                description: 'Выберите наиболее подходящий вариант',
                answers: {
                    radio: {
                        allowed: true,
                        options: [
                            { uuid: 'opt-1-3-1-abc890', value: 'Школьник' },
                            { uuid: 'opt-1-3-2-def123', value: 'Студент' },
                            { uuid: 'opt-1-3-3-ghi456', value: 'Работаю' },
                            { uuid: 'opt-1-3-4-jkl789', value: 'Пенсионер' },
                            { uuid: 'opt-1-3-5-mno012', value: 'В декрете' },
                        ],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: true,
                        options: {
                            max_size: 200,
                            placeholder: 'Другое',
                        },
                    },
                },
            },
            {
                uuid: 'q-1-4-d4e5f6a7-b8c9-7d8e-1f0a-2b3c4d5e6f7a',
                number: 4,
                question: 'Сколько лет вы живете в этом городе?',
                description: null,
                answers: {
                    radio: {
                        allowed: true,
                        options: [
                            { uuid: 'opt-1-4-1-pqr345', value: 'Менее года' },
                            { uuid: 'opt-1-4-2-stu678', value: '1-5 лет' },
                            { uuid: 'opt-1-4-3-vwx901', value: '6-10 лет' },
                            { uuid: 'opt-1-4-4-yza234', value: '11-20 лет' },
                            { uuid: 'opt-1-4-5-bcd567', value: 'Более 20 лет' },
                        ],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: false,
                        options: null,
                    },
                },
            },
        ],
    },

    // БЛОК 2/6. Работа и возможности
    {
        block: {
            uuid: 'block-2-9g8h7i6j-2c3d-5e6f-7a8b-9c0d1e2f3g4h',
            number: 2,
            name: 'Работа и возможности',
            description: 'Оцените доступность рабочих мест и возможности для развития в городе.',
        },
        questions: [
            {
                uuid: 'q-2-1-e5f6a7b8-c9d0-8e9f-2a1b-3c4d5e6f7a8b',
                number: 1,
                question: 'Где вы работаете?',
                description: null,
                answers: {
                    radio: {
                        allowed: true,
                        options: [
                            {
                                uuid: 'opt-2-1-1-cde678',
                                value: 'В центре города',
                            },
                            {
                                uuid: 'opt-2-1-2-fgh901',
                                value: 'В спальном районе',
                            },
                            { uuid: 'opt-2-1-3-ijk234', value: 'На окраине' },
                            { uuid: 'opt-2-1-4-lmn567', value: 'В пригороде' },
                            { uuid: 'opt-2-1-5-opq890', value: 'Удаленно' },
                        ],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: true,
                        options: {
                            max_size: 200,
                            placeholder: 'Другое место',
                        },
                    },
                },
            },
            {
                uuid: 'q-2-2-f6a7b8c9-d0e1-9f0a-3b2c-4d5e6f7a8b9c',
                number: 2,
                question: 'Как вы добираетесь до работы?',
                description: 'Можно выбрать несколько вариантов',
                answers: {
                    radio: {
                        allowed: false,
                        options: [],
                    },
                    checkbox: {
                        allowed: true,
                        options: [
                            { uuid: 'opt-2-2-1-rst123', value: 'Пешком' },
                            {
                                uuid: 'opt-2-2-2-tuv456',
                                value: 'На общественном транспорте',
                            },
                            {
                                uuid: 'opt-2-2-3-wxy789',
                                value: 'На автомобиле',
                            },
                            {
                                uuid: 'opt-2-2-4-zab012',
                                value: 'На велосипеде',
                            },
                            { uuid: 'opt-2-2-5-cde345', value: 'На такси' },
                        ],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: true,
                        options: {
                            max_size: 200,
                            placeholder: 'Другой способ',
                        },
                    },
                },
            },
            {
                uuid: 'q-2-3-a7b8c9d0-e1f2-0a1b-4c3d-5e6f7a8b9c0d',
                number: 3,
                question: 'Сколько времени в минутах вы тратите на дорогу до работы?',
                description: null,
                answers: {
                    radio: {
                        allowed: false,
                        options: [],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: false,
                        options: {
                            step: 5,
                            min: 0,
                            max: 180,
                        },
                    },
                    text_field: {
                        allowed: false,
                        options: null,
                    },
                },
            },
            {
                uuid: 'q-2-4-b8c9d0e1-f2a3-1b2c-5d4e-6f7a8b9c0d1e',
                number: 4,
                question: 'Оцените возможность трудоустройства в городе',
                description: 'От 1 до 10',
                answers: {
                    radio: {
                        allowed: false,
                        options: [],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: true,
                        options: {
                            step: 1,
                            min: 1,
                            max: 100,
                        },
                    },
                    text_field: {
                        allowed: false,
                        options: null,
                    },
                },
            },
            {
                uuid: 'q-2-5-c9d0e1f2-a3b4-2c3d-6e5f-7a8b9c0d1e2f',
                number: 5,
                question: 'Каких возможностей для развития не хватает в городе?',
                description: 'Выберите все подходящие варианты',
                answers: {
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    radio: {
                        allowed: true,
                        options: [
                            { uuid: 'opt-2-5-1-efg456', value: 'Коворкингов' },
                            {
                                uuid: 'opt-2-5-2-hij789',
                                value: 'Бизнес-инкубаторов',
                            },
                            {
                                uuid: 'opt-2-5-3-klm012',
                                value: 'Образовательных курсов',
                            },
                            { uuid: 'opt-2-5-4-nop345', value: 'IT-кластеров' },
                            {
                                uuid: 'opt-2-5-5-qrs678',
                                value: 'Промышленных зон',
                            },
                        ],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: true,
                        options: {
                            max_size: 300,
                            placeholder: 'Другое',
                        },
                    },
                },
            },
        ],
    },

    // БЛОК 3/6. Ваш ежедневный маршрут
    {
        block: {
            uuid: 'block-3-h5i6j7k8-3d4e-6f7g-8a9b-0c1d2e3f4g5h',
            number: 3,
            name: 'Ваш ежедневный маршрут',
            description: 'Расскажите о ваших типичных передвижениях по городу.',
        },
        questions: [
            {
                uuid: 'q-3-1-d0e1f2a3-b4c5-3d4e-7f6g-8a9b0c1d2e3f',
                number: 1,
                question: 'Каким транспортом вы пользуетесь чаще всего?',
                description: null,
                answers: {
                    radio: {
                        allowed: true,
                        options: [
                            { uuid: 'opt-3-1-1-tuv789', value: 'Автобус' },
                            { uuid: 'opt-3-1-2-wxy012', value: 'Троллейбус' },
                            { uuid: 'opt-3-1-3-zab345', value: 'Трамвай' },
                            { uuid: 'opt-3-1-4-cde678', value: 'Метро' },
                            {
                                uuid: 'opt-3-1-5-fgh901',
                                value: 'Личный автомобиль',
                            },
                        ],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: true,
                        options: {
                            max_size: 200,
                            placeholder: 'Другой транспорт',
                        },
                    },
                },
            },
            {
                uuid: 'q-3-2-e1f2a3b4-c5d6-4e5f-8g7h-9a8b9c0d1e2f',
                number: 2,
                question: 'Какие проблемы на маршруте вас беспокоят?',
                description: 'Можно выбрать несколько',
                answers: {
                    radio: {
                        allowed: false,
                        options: [],
                    },
                    checkbox: {
                        allowed: true,
                        options: [
                            { uuid: 'opt-3-2-1-ijk234', value: 'Пробки' },
                            {
                                uuid: 'opt-3-2-2-lmn567',
                                value: 'Переполненный транспорт',
                            },
                            {
                                uuid: 'opt-3-2-3-opq890',
                                value: 'Долгое ожидание',
                            },
                            {
                                uuid: 'opt-3-2-4-rst123',
                                value: 'Отсутствие прямых маршрутов',
                            },
                            {
                                uuid: 'opt-3-2-5-uvw456',
                                value: 'Плохое состояние дорог',
                            },
                        ],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: true,
                        options: {
                            max_size: 300,
                            placeholder: 'Другая проблема',
                        },
                    },
                },
            },
            {
                uuid: 'q-3-3-f2a3b4c5-d6e7-5f6g-9h8i-0b9c0d1e2f3a',
                number: 3,
                question: 'Оцените удовлетворенность работой общественного транспорта',
                description: 'От 1 до 5',
                answers: {
                    radio: {
                        allowed: false,
                        options: [],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: true,
                        options: {
                            step: 1,
                            min: 1,
                            max: 5,
                        },
                    },
                    text_field: {
                        allowed: false,
                        options: null,
                    },
                },
            },
            {
                uuid: 'q-3-4-a3b4c5d6-e7f8-6g7h-0i9j-1c2d3e4f5a6b',
                number: 4,
                question: 'Сколько остановок вы обычно проезжаете?',
                description: null,
                answers: {
                    radio: {
                        allowed: true,
                        options: [
                            {
                                uuid: 'opt-3-4-1-xyz789',
                                value: '1-3 остановки',
                            },
                            {
                                uuid: 'opt-3-4-2-abc012',
                                value: '4-7 остановок',
                            },
                            {
                                uuid: 'opt-3-4-3-def345',
                                value: '8-12 остановок',
                            },
                            {
                                uuid: 'opt-3-4-4-ghi678',
                                value: 'Более 12 остановок',
                            },
                        ],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: false,
                        options: null,
                    },
                },
            },
        ],
    },

    // БЛОК 4/6. Городская жизнь: дела, поездки и впечатления
    {
        block: {
            uuid: 'block-4-i6j7k8l9-4e5f-7g8h-9a0b-1c2d3e4f5g6h',
            number: 4,
            name: 'Городская жизнь: дела, поездки и впечатления',
            description: 'Поделитесь впечатлениями от городской инфраструктуры и досуга.',
        },
        questions: [
            {
                uuid: 'q-4-1-b4c5d6e7-f8g9-6h7i-1j0k-2d3e4f5a6b7c',
                number: 1,
                question: 'Как часто вы посещаете культурные мероприятия?',
                description: null,
                answers: {
                    radio: {
                        allowed: true,
                        options: [
                            {
                                uuid: 'opt-4-1-1-jkl012',
                                value: 'Несколько раз в неделю',
                            },
                            { uuid: 'opt-4-1-2-mno345', value: 'Раз в неделю' },
                            {
                                uuid: 'opt-4-1-3-pqr678',
                                value: 'Несколько раз в месяц',
                            },
                            { uuid: 'opt-4-1-4-stu901', value: 'Раз в месяц' },
                            { uuid: 'opt-4-1-5-vwx234', value: 'Реже' },
                        ],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: false,
                        options: null,
                    },
                },
            },
            {
                uuid: 'q-4-2-c5d6e7f8-g9h0-7i8j-2k1l-3e4f5a6b7c8d',
                number: 2,
                question: 'Какие места вы посещаете?',
                description: 'Выберите все подходящие варианты',
                answers: {
                    radio: {
                        allowed: false,
                        options: [],
                    },
                    checkbox: {
                        allowed: true,
                        options: [
                            { uuid: 'opt-4-2-1-yza345', value: 'Парки' },
                            { uuid: 'opt-4-2-2-bcd678', value: 'Театры' },
                            { uuid: 'opt-4-2-3-cde901', value: 'Кинотеатры' },
                            {
                                uuid: 'opt-4-2-4-efg234',
                                value: 'Торговые центры',
                            },
                            {
                                uuid: 'opt-4-2-5-fgh567',
                                value: 'Кафе и рестораны',
                            },
                            {
                                uuid: 'opt-4-2-6-ghi890',
                                value: 'Спортивные клубы',
                            },
                        ],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: true,
                        options: {
                            max_size: 250,
                            placeholder: 'Другое место',
                        },
                    },
                },
            },
            {
                uuid: 'q-4-3-d6e7f8g9-h0i1-8j9k-3l2m-4f5a6b7c8d9e',
                number: 3,
                question: 'Оцените качество городских парков и зон отдыха',
                description: 'От 1 до 10',
                answers: {
                    radio: {
                        allowed: false,
                        options: [],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: true,
                        options: {
                            step: 1,
                            min: 1,
                            max: 10,
                        },
                    },
                    text_field: {
                        allowed: false,
                        options: null,
                    },
                },
            },
            {
                uuid: 'q-4-4-e7f8g9h0-i1j2-9k0l-4m3n-5a6b7c8d9e0f',
                number: 4,
                question: 'Чего не хватает в вашем районе для комфортной жизни?',
                description: null,
                answers: {
                    radio: {
                        allowed: false,
                        options: [],
                    },
                    checkbox: {
                        allowed: true,
                        options: [
                            { uuid: 'opt-4-4-1-hij123', value: 'Магазинов' },
                            { uuid: 'opt-4-4-2-klm456', value: 'Аптек' },
                            {
                                uuid: 'opt-4-4-3-nop789',
                                value: 'Детских площадок',
                            },
                            {
                                uuid: 'opt-4-4-4-qrs012',
                                value: 'Спортплощадок',
                            },
                            {
                                uuid: 'opt-4-4-5-tuv345',
                                value: 'Парковочных мест',
                            },
                        ],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: true,
                        options: {
                            max_size: 350,
                            placeholder: 'Другое',
                        },
                    },
                },
            },
            {
                uuid: 'q-4-5-f8g9h0i1-j2k3-0l1m-5n4o-6b7c8d9e0f1a',
                number: 5,
                question: 'Как часто вы путешествуете в другие города?',
                description: null,
                answers: {
                    radio: {
                        allowed: true,
                        options: [
                            { uuid: 'opt-4-5-1-wxy567', value: 'Раз в неделю' },
                            { uuid: 'opt-4-5-2-yza890', value: 'Раз в месяц' },
                            {
                                uuid: 'opt-4-5-3-abc123',
                                value: 'Раз в полгода',
                            },
                            { uuid: 'opt-4-5-4-def456', value: 'Раз в год' },
                            { uuid: 'opt-4-5-5-ghi789', value: 'Реже' },
                        ],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: false,
                        options: null,
                    },
                },
            },
        ],
    },

    // БЛОК 5/6. Что бы вы улучшили в городе?
    {
        block: {
            uuid: 'block-5-j7k8l9m0-5f6g-8h9i-0a1b-2c3d4e5f6g7h',
            number: 5,
            name: 'Что бы вы улучшили в городе?',
            description: 'Ваши предложения по развитию городской среды.',
        },
        questions: [
            {
                uuid: 'q-5-1-g9h0i1j2-k3l4-1m2n-6o5p-7c8d9e0f1a2b',
                number: 1,
                question: 'Что в городе нуждается в улучшении в первую очередь?',
                description: 'Выберите не более 3 вариантов',
                answers: {
                    radio: {
                        allowed: false,
                        options: [],
                    },
                    checkbox: {
                        allowed: true,
                        options: [
                            { uuid: 'opt-5-1-1-jkl456', value: 'Дороги' },
                            {
                                uuid: 'opt-5-1-2-mno789',
                                value: 'Общественный транспорт',
                            },
                            { uuid: 'opt-5-1-3-pqr012', value: 'Освещение' },
                            { uuid: 'opt-5-1-4-stu345', value: 'Безопасность' },
                            { uuid: 'opt-5-1-5-vwx678', value: 'Экология' },
                            {
                                uuid: 'opt-5-1-6-yza901',
                                value: 'Благоустройство дворов',
                            },
                        ],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: true,
                        options: {
                            max_size: 300,
                            placeholder: 'Свой вариант',
                        },
                    },
                },
            },
            {
                uuid: 'q-5-2-h0i1j2k3-l4m5-2n3o-7p6q-8d9e0f1a2b3c',
                number: 2,
                question: 'Оцените текущее состояние городской инфраструктуры',
                description: 'Где 1 - ужасно, 10 - отлично',
                answers: {
                    radio: {
                        allowed: false,
                        options: [],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: true,
                        options: {
                            step: 1,
                            min: 1,
                            max: 10,
                        },
                    },
                    text_field: {
                        allowed: false,
                        options: null,
                    },
                },
            },
            {
                uuid: 'q-5-3-i1j2k3l4-m5n6-3o4p-8q7r-9e0f1a2b3c4d',
                number: 3,
                question: 'Какие новые объекты нужны городу?',
                description: null,
                answers: {
                    radio: {
                        allowed: false,
                        options: [],
                    },
                    checkbox: {
                        allowed: true,
                        options: [
                            {
                                uuid: 'opt-5-3-1-abc234',
                                value: 'Торговые центры',
                            },
                            {
                                uuid: 'opt-5-3-2-def567',
                                value: 'Спортивные комплексы',
                            },
                            { uuid: 'opt-5-3-3-ghi890', value: 'Детские сады' },
                            { uuid: 'opt-5-3-4-jkl123', value: 'Школы' },
                            { uuid: 'opt-5-3-5-mno456', value: 'Больницы' },
                            {
                                uuid: 'opt-5-3-6-pqr789',
                                value: 'Парки развлечений',
                            },
                        ],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: true,
                        options: {
                            max_size: 300,
                            placeholder: 'Другое',
                        },
                    },
                },
            },
            {
                uuid: 'q-5-4-j2k3l4m5-n6o7-4p5q-9r8s-0f1a2b3c4d5e',
                number: 4,
                question: 'Готовы ли вы участвовать в улучшении города?',
                description: null,
                answers: {
                    radio: {
                        allowed: true,
                        options: [
                            {
                                uuid: 'opt-5-4-1-stu012',
                                value: 'Да, готов(а) активно участвовать',
                            },
                            { uuid: 'opt-5-4-2-vwx345', value: 'Скорее да' },
                            {
                                uuid: 'opt-5-4-3-yza678',
                                value: 'Затрудняюсь ответить',
                            },
                            { uuid: 'opt-5-4-4-bcd901', value: 'Скорее нет' },
                            { uuid: 'opt-5-4-5-efg234', value: 'Нет' },
                        ],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: false,
                        options: null,
                    },
                },
            },
        ],
    },

    // БЛОК 6/6. Вы и город
    {
        block: {
            uuid: 'block-6-k8l9m0n1-6g7h-9i0j-1b2c-3d4e5f6g7h8i',
            number: 6,
            name: 'Вы и город',
            description: 'Финальные вопросы о вашем отношении к городу.',
        },
        questions: [
            {
                uuid: 'q-6-1-k3l4m5n6-o7p8-5q6r-0s9t-1a2b3c4d5e6f',
                number: 1,
                question: 'Чувствуете ли вы связь с городом?',
                description: null,
                answers: {
                    radio: {
                        allowed: true,
                        options: [
                            {
                                uuid: 'opt-6-1-1-ghj567',
                                value: 'Да, очень сильную',
                            },
                            { uuid: 'opt-6-1-2-klm890', value: 'Скорее да' },
                            { uuid: 'opt-6-1-3-nop123', value: 'Нейтрально' },
                            { uuid: 'opt-6-1-4-qrs456', value: 'Скорее нет' },
                            {
                                uuid: 'opt-6-1-5-tuv789',
                                value: 'Нет, совсем не чувствую',
                            },
                        ],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: false,
                        options: null,
                    },
                },
            },
            {
                uuid: 'q-6-2-l4m5n6o7-p8q9-6r7s-1t0u-2b3c4d5e6f7g',
                number: 2,
                question: 'Что для вас значит этот город?',
                description: 'Опишите своими словами',
                answers: {
                    radio: {
                        allowed: false,
                        options: [],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: true,
                        options: {
                            max_size: 500,
                            placeholder: 'Напишите здесь...',
                        },
                    },
                },
            },
            {
                uuid: 'q-6-3-m5n6o7p8-q9r0-7s8t-2u1v-3c4d5e6f7g8h',
                number: 3,
                question: 'Рекомендовали бы вы город для переезда?',
                description: null,
                answers: {
                    radio: {
                        allowed: true,
                        options: [
                            {
                                uuid: 'opt-6-3-1-wxy890',
                                value: 'Однозначно да',
                            },
                            { uuid: 'opt-6-3-2-zab123', value: 'Скорее да' },
                            {
                                uuid: 'opt-6-3-3-cde456',
                                value: 'Затрудняюсь ответить',
                            },
                            { uuid: 'opt-6-3-4-fgh789', value: 'Скорее нет' },
                            {
                                uuid: 'opt-6-3-5-ijk012',
                                value: 'Однозначно нет',
                            },
                        ],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: true,
                        options: {
                            max_size: 300,
                            placeholder: 'Почему?',
                        },
                    },
                },
            },
            {
                uuid: 'q-6-4-n6o7p8q9-r0s1-8t9u-3v2w-4d5e6f7g8h9i',
                number: 4,
                question: 'Оцените качество жизни в городе в целом',
                description: 'От 1 до 10',
                answers: {
                    radio: {
                        allowed: false,
                        options: [],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: true,
                        options: {
                            step: 1,
                            min: 1,
                            max: 10,
                        },
                    },
                    text_field: {
                        allowed: false,
                        options: null,
                    },
                },
            },
            {
                uuid: 'q-6-5-o7p8q9r0-s1t2-9u0v-4w3x-5e6f7g8h9i0j',
                number: 5,
                question: 'Что бы вы хотели изменить в городе?',
                description: 'Ваши пожелания',
                answers: {
                    radio: {
                        allowed: false,
                        options: [],
                    },
                    checkbox: {
                        allowed: true,
                        options: [
                            {
                                uuid: 'opt-6-5-1-lmn345',
                                value: 'Больше зелени',
                            },
                            {
                                uuid: 'opt-6-5-2-opq678',
                                value: 'Больше парковок',
                            },
                            {
                                uuid: 'opt-6-5-3-rst901',
                                value: 'Больше велодорожек',
                            },
                            {
                                uuid: 'opt-6-5-4-uvw234',
                                value: 'Больше пешеходных зон',
                            },
                            {
                                uuid: 'opt-6-5-5-xyz567',
                                value: 'Чистоту на улицах',
                            },
                        ],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: true,
                        options: {
                            max_size: 400,
                            placeholder: 'Свой вариант',
                        },
                    },
                },
            },
            {
                uuid: 'q-6-6-p8q9r0s1-t2u3-0v1w-5x4y-6f7g8h9i0j1k',
                number: 6,
                question: 'Ваш любимый уголок в городе',
                description: 'Поделитесь местом, которое вам особенно дорого',
                answers: {
                    radio: {
                        allowed: false,
                        options: [],
                    },
                    checkbox: {
                        allowed: false,
                        options: [],
                    },
                    slider: {
                        allowed: false,
                        options: null,
                    },
                    text_field: {
                        allowed: true,
                        options: {
                            max_size: 300,
                            placeholder: 'Например: набережная, парк, улица...',
                        },
                    },
                },
            },
        ],
    },
];
