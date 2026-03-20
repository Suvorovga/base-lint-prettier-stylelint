# Laishevo

Laishevo – современное веб-приложение на React + TypeScript, использующее Vite в качестве сборщика и набор инструментов для обеспечения качества кода (ESLint, Prettier, Stylelint, Husky). Проект полностью настроен для разработки, сборки, тестирования и автоматического форматирования.

## Общее описание

Приложение построено на React 19 и TypeScript 5.9, использует React-Router v7, React-Hook-Form, Zod для валидации и React-Leaflet для работы с картами. UI-компоненты созадны внутри проекта, а диалоговые окна, селеткы и слайдеры – из Radix UI.

## Технологический стек

| Категория     | Технологии             | Версии            |
| ------------- | ---------------------- | ----------------- |
| Фреймворк     | React                  | ^19.2.0           |
| Бандлер       | Vite                   | ^7.3.1            |
| Типизация     | TypeScript             | ~5.9.3            |
| Маршрутизация | react-router-dom       | ^7.13.1           |
| Формы         | react-hook-form        | ^7.71.2           |
| Валидация     | zod                    | ^4.3.6            |
| UI-компоненты | @headlessui/react      | ^2.2.9            |
|               | @radix-ui/react-dialog | ^1.1.15           |
|               | @radix-ui/react-slider | ^1.3.6            |
| Карты         | leaflet, react-leaflet | ^1.9.4 / ^5.0.0   |
| HTTP-клиент   | axios                  | ^1.13.6           |
| Утилиты       | clsx, nanoid           | ^2.1.1 / ^5.1.6   |
| Линтеры       | ESLint, Stylelint      | ^9.39.1 / ^17.4.0 |
| Форматтер     | Prettier               | ^3.8.1            |
| Git-хуки      | Husky, lint-staged     | ^9.1.7 / ^16.3.1  |

## Установка и запуск

### 1. Клонировать репозиторий

```
git clone <repository-url>
cd laishevo
```

### 2. Установить зависимости

```
pnpm install
```

### 3. Запустить в режиме разработки

```
pnpm run dev
```

## Сборка для продакшн

```
pnpm run build
```

## Запуск через Docker

```
docker build -t laishevo .
docker run -d -p 5174:5174 --name laishevo-container laishevo
```

## Скрипты pnpm

| Команда         | Описание                                                            |
| --------------- | ------------------------------------------------------------------- |
| `dev`           | Запуск Vite в режиме разработки с поддержкой --host                 |
| `build`         | Транспиляция TypeScript (tsc -b) + сборка Vite                      |
| `preview`       | Локальный сервер для просмотра готовой сборки                       |
| `lint`          | Запуск ESLint (JS/TS) без авто-исправлений                          |
| `lint:fix`      | Авто-исправление ESLint-ошибок (тихий режим)                        |
| `format`        | Форматирование кода Prettier-ом                                     |
| `format:check`  | Проверка соответствия формату без изменения файлов                  |
| `stylelint`     | Проверка CSS/SCSS                                                   |
| `stylelint:fix` | Авто-исправление стилей                                             |
| `prepare`       | Установка Husky-хуков (выполняется автоматически после npm install) |

## Код-стайл и линтинг

- **ESLint** – строгие правила, включающие import, react-hooks, prettier и simple-import-sort
- **Prettier** – единый стиль форматирования для всех файлов (js, jsx, ts, tsx, json, css, md)
- **Stylelint** – проверка CSS/SCSS с использованием stylelint-config-standard и stylelint-order

### Автоматический запуск при коммите

```
"lint-staged": {
  "*.{js,jsx,ts,tsx}": ["eslint --fix", "prettier --write"],
  "*.{css,scss}": ["stylelint --fix", "prettier --write"],
  "*.{json,md}": ["prettier --write"]
}
```

Husky запускает lint-staged перед каждым git commit, гарантируя, что в репозиторий попадают только чистые файлы.

## Git-хуки и CI

- Husky устанавливает pre-commit и pre-push хуки
- При pre-commit автоматически запускаются линтеры и форматтеры
- При pre-push можно добавить дополнительные проверки (например, тесты) – достаточно расширить файл .husky/pre-push

## Структура проекта

```
laishevo/
├── src/
│   ├── api/                 # запросы
│   ├── app/                 # подкапотные методы (Route, Providers, State-managers)
│   ├── assets/              # image, fonts, svg and other static
│   ├── common/              # общие файлы
│   ├── constants/           # константы
│   ├── hooks/               # пользовательские хуки
│   ├── ui/                  # UI-компоненты
│   ├── css/                 # глобальные стили
│   ├── features/            # фичи для pages
│   ├── pages/               # маршруты / страницы
│   ├── widgets/             # виджеты с внутренней логикой
│   ├── App.tsx              # файл приложения
│   └── main.tsx             # точка входа
│
├── vite.config.ts           # конфигурация Vite
├── tsconfig.json            # TypeScript
├── .eslintrc.cjs            # ESLint
├── .prettierrc.cjs          # Prettier
├── .stylelintrc.cjs         # Stylelint
└── package.json
```
