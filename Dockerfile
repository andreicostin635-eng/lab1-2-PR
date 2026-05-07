# Используем официальный образ Node.js
FROM node:20-alpine

# Создаем рабочую директорию в контейнере
WORKDIR /usr/src/app

# Копируем package.json и package-lock.json
COPY package*.json ./

# Устанавливаем зависимости
RUN npm install

# Копируем весь код проекта в контейнер
COPY . .

# Команды запуска мы зададим в docker-compose, поэтому тут CMD можно не писать
