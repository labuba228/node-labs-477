const assert = require('assert');
const { calculatePi, createServer, STUDENT_NAME, GROUP_NAME, VARIANT } = require('./index');

async function runTests() {
  console.log('=== Тестирование Лабораторной работы №11 ===\n');

  // 1. Проверка вычисления Пи до 13-го знака без библиотек
  const pi = calculatePi(VARIANT);
  console.log(`Вычисленное Пи (${VARIANT} знаков): ${pi}`);
  assert.strictEqual(pi, '3.1415926535897', 'Число Пи должно быть вычислено точно до 13 знака');

  // 2. Проверка HTTP-сервера
  const server = createServer();
  const port = 3011;
  await new Promise((resolve) => server.listen(port, resolve));

  try {
    const res = await fetch(`http://localhost:${port}/`);
    const body = await res.text();
    assert.strictEqual(res.status, 200);
    assert.ok(body.includes(STUDENT_NAME), 'Ответ должен содержать ФИО студента');
    assert.ok(body.includes(GROUP_NAME), 'Ответ должен содержать группу студента');
    assert.ok(body.includes(pi), 'Ответ должен содержать вычисленное число Пи');
    console.log(`HTTP GET / -> Статус: ${res.status}`);
    console.log(`Содержимое ответа проверено: ФИО, группа ${GROUP_NAME}, Пи=${pi}`);
    console.log('\n✅ Все тесты ЛР11 успешно пройдены!');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

runTests().catch((err) => {
  console.error('❌ Ошибка в тестах ЛР11:', err);
  process.exit(1);
});
