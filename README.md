# LogicVote — Система голосования за идеи

LogicVote — это full-stack веб-приложение, позволяющее пользователям голосовать за идеи по развитию продукта. Система ограничивает количество голосов до 10 с одного IP-адреса, чтобы предотвратить накрутки.

## Скриншот

![Скриншот приложения LogicVote](screenshot.png)

## Используемые технологии

| Frontend | Backend | Database | Infra / Tooling |
|---|---|---|---|
| ![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white) ![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white) | ![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Fastify](https://img.shields.io/badge/Fastify-000000?logo=fastify&logoColor=white) ![Prisma](https://img.shields.io/badge/Prisma-2D3748?logo=prisma&logoColor=white) | ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white) | ![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white) ![Vite](https://img.shields.io/badge/Vite_Config-646CFF?logo=vite&logoColor=white) ![TSConfig](https://img.shields.io/badge/tsconfig-3178C6?logo=typescript&logoColor=white) ![Tailwind Config](https://img.shields.io/badge/tailwind.config.js-06B6D4?logo=tailwindcss&logoColor=white) |


## Архитектура

Проект разделен на две основные части: `backend` и `frontend`.

- **`backend/`**: Содержит серверную логику, API на Fastify, работу с базой данных через Prisma.
- **`frontend/`**: Клиентское приложение на React, которое взаимодействует с бэкенд API.

## Инструкция по локальному запуску

### Требования

- Node.js (v18+)
- npm
- Docker и Docker Compose

### 1. Запуск базы данных

Для запуска PostgreSQL используется Docker. Выполните следующую команду в корневой директории проекта:

```bash
docker-compose up -d
```

Эта команда создаст и запустит контейнер с базой данных PostgreSQL, которая будет доступна на `localhost:5432`.

### 2. Настройка и запуск бэкенда

Откройте новый терминал и выполните следующие команды:

```bash
# 1. Перейдите в директорию бэкенда
cd backend

# 2. Установите зависимости
npm install

# 3. Создайте .env файл для подключения к БД
# (В Windows используйте `copy`, в macOS/Linux - `cp`)
copy .env.example .env

# 4. Примените миграции для создания таблиц в БД
npx prisma migrate dev --name init

# 5. Заполните базу данных начальными данными
npx prisma db seed

# 6. Запустите бэкенд-сервер в режиме разработки
npm run dev
```

Сервер будет запущен на `http://localhost:5173`.

### 3. Настройка и запуск фронтенда

Откройте еще один терминал и выполните следующие команды:

```bash
# 1. Перейдите в директорию фронтенда
cd frontend

# 2. Установите зависимости
npm install

# 3. Запустите фронтенд-сервер в режиме разработки
npm run dev
```

Приложение будет доступно в вашем браузере по адресу `http://localhost:5173`.

## Функционал

- **Просмотр идей**: Список идей загружается с бэкенда и отсортирован по количеству голосов.
- **Голосование**: Пользователь может проголосовать за любую идею. Кнопка голосования блокируется после успешного голоса.
- **Ограничение по IP**: С одного IP-адреса можно проголосовать не более чем за 10 *разных* идей.
- **Обработка ошибок**: При попытке повторного голосования или превышении лимита сервер вернет ошибку, которая будет отображена пользователю.
