/**
 * Задание 4: Исследование цикла событий (Event Loop) в Node.js
 *
 * Порядок выполнения и объяснение по фазам цикла событий:
 * 1) "5. Синхронный код" — выполняется первым, так как находится в основном стеке вызовов (Call Stack).
 *    Асинхронные колбэки не запускаются, пока синхронный код не завершится.
 * 2) "3. process.nextTick" — очередь process.nextTick имеет наивысший приоритет среди микрозадач
 *    и полностью опустошается сразу после завершения текущей синхронной фазы, до перехода к Event Loop.
 * 3) "4. Promise.then" — очередь микрозадач Promise (Microtask Queue) выполняется сразу после очереди nextTick,
 *    также до начала следующей фазы Event Loop.
 * 4) "1. setTimeout" — колбэк таймера с нулевой задержкой попадает в фазу Timers (первая фаза цикла событий).
 * 5) "2. setImmediate" — колбэк setImmediate выполняется в фазе Check (после фазы Poll).
 *    При вызове из основного модуля вне I/O-цикла первым срабатывает setTimeout(..., 0) в фазе Timers,
 *    а затем setImmediate в фазе Check.
 */

setTimeout(() => {
  console.log('1. setTimeout');
}, 0);

setImmediate(() => {
  console.log('2. setImmediate');
});

process.nextTick(() => {
  console.log('3. process.nextTick');
});

Promise.resolve().then(() => {
  console.log('4. Promise.then');
});

console.log('5. Синхронный код');
