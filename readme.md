## Зависимости

Установить глобально, чтобы не тащить зависимости в проект:

```
npm i -g nodemon sync-request
```

## Настройка

server.js:

```
/**
 * хост/порт на котором стартует http-сервер
 **/
const port = 3000;
const hostname = "localhost";
/**
 * сколько раз будет отдан артефакт в ответ на HTTP-GET запрос,
 * после этого в ответ подставляется пустое ("") body
 **/
const REQUEST_COUNTER_MAX = 20;
```

## Старт

```
npm run start
```

## Обновление артефакта

server.js:

```
const cookie = `
long-cookie...
`;

```
