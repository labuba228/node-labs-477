const EventEmitter = require('events');

/**
 * Вычисление arctan(1/x) * scale через ряд Тейлора с BigInt
 */
function arccotBigInt(x, scale) {
  const xBig = BigInt(x);
  const xSq = xBig * xBig;
  let sum = 0n;
  let power = scale / xBig;
  let k = 0n;
  let sign = 1n;

  while (power > 0n) {
    const term = power / (2n * k + 1n);
    if (term === 0n) break;
    sum += sign * term;
    power /= xSq;
    k += 1n;
    sign = -sign;
  }

  return sum;
}

/**
 * Вычисление числа Пи до заданной точности без сторонних библиотек
 * (формула Мачина: pi/4 = 4*arctan(1/5) - arctan(1/239))
 */
function calculatePi(digits = 7) {
  const guard = 10;
  const scale = 10n ** BigInt(digits + guard);
  const piScaled = 4n * (4n * arccotBigInt(5, scale) - arccotBigInt(239, scale));
  const piStr = (piScaled / 10n ** BigInt(guard)).toString();
  const intPart = piStr.slice(0, piStr.length - digits);
  const fracPart = piStr.slice(piStr.length - digits);
  return `${intPart}.${fracPart}`;
}

/**
 * Класс OrderHandler для асинхронной обработки заказов с таймерами
 */
class OrderHandler extends EventEmitter {
  constructor(delayMs = 2000) {
    super();
    this.delayMs = delayMs;

    this.on('order:start', (orderId) => {
      console.log(`→ [order:start] Заказ #${orderId} начат`);
    });

    this.on('order:processing', ({ orderId, message }) => {
      console.log(`→ [order:processing] Заказ #${orderId}: ${message}`);
    });

    this.on('order:complete', ({ orderId, sum }) => {
      const piValue = calculatePi(7);
      console.log(`💰 Заказ #${orderId} завершён на сумму ${sum} руб. PI = ${piValue}`);
    });
  }

  processOrder(orderId) {
    this.emit('order:start', orderId);

    setTimeout(() => {
      this.emit('order:processing', { orderId, message: 'Идёт обработка...' });

      setTimeout(() => {
        const sum = Math.floor(Math.random() * 901) + 100; // 100..1000
        this.emit('order:complete', { orderId, sum });
      }, this.delayMs);
    }, this.delayMs);
  }
}

module.exports = { OrderHandler, calculatePi };
