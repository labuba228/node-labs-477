# Лабораторная работа №12: Цикл событий, таймеры и EventEmitter

**Студент:** Куксов Александр Денисович  
**Группа:** 477  
**Вариант:** 13

## Задания
1. `index.js` — класс `AppServer extends EventEmitter` с событиями `server:started`, `request:received`, `server:stopped`.
2. `logger.js` — асинхронное логирование событий сервера в `logs.txt`.
3. `orderHandler.js` — класс `OrderHandler extends EventEmitter` с эмуляцией обработки заказа по таймерам и вычислением $\pi$ до 7 знаков без сторонних библиотек (`GET /order/:id`).
4. `event-loop-demo.js` — демонстрация порядка выполнения фаз цикла событий (`Call Stack`, `nextTick`, `Promise`, `setTimeout`, `setImmediate`).
5. `userTracker.js` — класс `UserTracker extends EventEmitter` с кастомным событием `user:action`.

## Запуск
```bash
npm test
npm start
npm run demo
npm run tracker
```
