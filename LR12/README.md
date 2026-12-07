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

## Скриншоты поэтапного выполнения

### Шаг 1: server and orders
![Шаг 1](screenshots/step_01_server_and_orders.png)

### Шаг 2: logs txt
![Шаг 2](screenshots/step_02_logs_txt.png)

### Шаг 3: event loop demo
![Шаг 3](screenshots/step_03_event_loop_demo.png)

### Шаг 4: user tracker
![Шаг 4](screenshots/step_04_user_tracker.png)

### Шаг 5: test all
![Шаг 5](screenshots/step_05_test_all.png)
