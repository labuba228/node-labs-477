const assert = require('assert');
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const FileManagerHybrid = require('./fileOperationsHybrid');
const { runBenchmark } = require('./benchmark');

async function testAll() {
  console.log('=== Комплексное тестирование ЛР №13 ===\n');

  // 1. Задание 1: Колбэки
  console.log('--- 1. test-callbacks.js ---');
  const cbOut = execSync('node test-callbacks.js', { cwd: __dirname, encoding: 'utf8' });
  console.log(cbOut.trim());

  // 2. Задание 2: Промисы
  console.log('\n--- 2. test-promises.js ---');
  const promOut = execSync('node test-promises.js', { cwd: __dirname, encoding: 'utf8' });
  console.log(promOut.trim());

  // 3. Задание 3: Гибридный модуль
  console.log('\n--- 3. FileManagerHybrid (колбэки + промисы + ошибки) ---');
  const hybrid = new FileManagerHybrid('./test-data-hybrid');

  // Режим промисов
  await hybrid.createFile('hybrid1.txt', 'Куксов Александр, группа 477');
  const text1 = await hybrid.readFile('hybrid1.txt');
  assert.ok(text1.includes('477'));
  console.log(`Промис-режим: прочитано "${text1}"`);

  // Режим колбэков
  await new Promise((resolve, reject) => {
    hybrid.createFile('hybrid2.txt', 'Вариант 13', (err) => {
      if (err) return reject(err);
      hybrid.readFile('hybrid2.txt', (err2, text2) => {
        if (err2) return reject(err2);
        assert.strictEqual(text2, 'Вариант 13');
        console.log(`Колбэк-режим: прочитано "${text2}"`);
        resolve();
      });
    });
  });

  // Проверка обработки ошибок (несуществующий файл)
  let errCaught = false;
  try {
    await hybrid.readFile('missing.txt');
  } catch (err) {
    errCaught = err.code === 'ENOENT';
  }
  assert.ok(errCaught, 'Ожидалась ошибка ENOENT для отсутствующего файла');
  console.log('Обработка ошибок (ENOENT): пройдена');

  // Очистка
  await hybrid.deleteFile('hybrid1.txt');
  await hybrid.deleteFile('hybrid2.txt');
  fs.rmSync(path.join(__dirname, 'test-data'), { recursive: true, force: true });
  fs.rmSync(path.join(__dirname, 'test-data-promises'), { recursive: true, force: true });
  fs.rmSync(path.join(__dirname, 'test-data-hybrid'), { recursive: true, force: true });

  // 4. Задание 4: Бенчмарк
  console.log('\n--- 4. Бенчмарк производительности ---');
  const bench = await runBenchmark(30);
  assert.ok(bench.syncMs >= 0 && bench.cbMs >= 0 && bench.promMs >= 0);

  console.log('\n✅ Все задания ЛР13 успешно пройдены!');
}

testAll().catch((err) => {
  console.error('❌ Ошибка в тестах ЛР13:', err);
  process.exit(1);
});
