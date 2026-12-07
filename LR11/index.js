const http = require('http');

const STUDENT_NAME = 'Куксов Александр Денисович';
const GROUP_NAME = '477';
const VARIANT = 13;

/**
 * Вычисление arctan(1/x) * scale через ряд Тейлора с использованием BigInt
 * arctan(1/x) = 1/x - 1/(3*x^3) + 1/(5*x^5) - ...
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
 * Вычисление числа Пи до заданного количества знаков после запятой
 * по формуле Мачина: pi/4 = 4*arctan(1/5) - arctan(1/239)
 * Сторонние библиотеки и Math.PI не используются.
 */
function calculatePi(digits) {
  const guard = 10;
  const scale = 10n ** BigInt(digits + guard);
  const piScaled = 4n * (4n * arccotBigInt(5, scale) - arccotBigInt(239, scale));
  const piStr = (piScaled / 10n ** BigInt(guard)).toString();
  const integerPart = piStr.slice(0, piStr.length - digits);
  const fractionalPart = piStr.slice(piStr.length - digits);
  return `${integerPart}.${fractionalPart}`;
}

function createServer() {
  const piValue = calculatePi(VARIANT);

  return http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(
      [
        '<!DOCTYPE html>',
        '<html lang="ru">',
        '<head><meta charset="UTF-8"><title>Лабораторная работа №11</title></head>',
        '<body>',
        `<p>${STUDENT_NAME}</p>`,
        `<p>${GROUP_NAME}</p>`,
        `<p>${piValue}</p>`,
        '</body>',
        '</html>',
      ].join('\n')
    );
  });
}

if (require.main === module) {
  const server = createServer();
  const PORT = 3000;
  server.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
    console.log(STUDENT_NAME);
    console.log(GROUP_NAME);
    console.log(calculatePi(VARIANT));
  });
}

module.exports = { calculatePi, createServer, STUDENT_NAME, GROUP_NAME, VARIANT };
