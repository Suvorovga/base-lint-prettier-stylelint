// типы для внутренней логики отрисовки
export const ANSWER_VALUES = {
    RADIO: 'radio',
    CHECKBOX: 'checkbox',
    SLIDER: 'slider',
    TEXT_FIELD: 'text_field',
    RADIO_TEXT: 'radio+text_field',
    CHECKBOX_TEXT: 'checkbox+text_field',
} as const;

// типы для полей формы через useForm и отправки на сервер
export const FORM_FIELDS_NAME = {
    RADIO: 'radio',
    CHECKBOX: 'checkbox',
    SLIDER: 'slider',
    TEXT_FIELD: 'text_field',
    OTHER: 'other',
} as const;

export const separationForm = '___';
