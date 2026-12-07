const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');

/**
 * Задание 4 (Бонусное): Сравнение производительности синхронных,
 * асинхронных (колбэки) и промис-операций
 */
async function runBenchmark(iterations = 50) {
  const dir = path.join(__dirname, 'bench-data');
  fs.mkdirSync(dir, { recursive: true });

  console.log(`=== СРАВНЕНИЕ ПРОИЗВОДИТЕЛЬНОСТИ (${iterations} файлов) ===\n`);

  // 1. Синхронные операции
  const tSyncStart = performance.now();
  for (let i = 0; i < iterations; i++) {
    const file = path.join(dir, `sync_${i}.txt`);
    fs.writeFileSync(file, `Sync payload #${i}`, 'utf8');
    fs.readFileSync(file, 'utf8');
    fs.unlinkSync(file);
  }
  const syncMs = performance.now() - tSyncStart;

  // 2. Асинхронные операции на колбэках (параллельно)
  const tCbStart = performance.now();
  await new Promise((resolve, reject) => {
    let completed = 0;
    for (let i = 0; i < iterations; i++) {
      const file = path.join(dir, `cb_${i}.txt`);
      fs.writeFile(file, `Callback payload #${i}`, 'utf8', (err) => {
        if (err) return reject(err);
        fs.readFile(file, 'utf8', (err2) => {
          if (err2) return reject(err2);
          fs.unlink(file, (err3) => {
            if (err3) return reject(err3);
            completed++;
            if (completed === iterations) resolve();
          });
        });
      });
    }
  });
  const cbMs = performance.now() - tCbStart;

  // 3. Асинхронные операции на промисах (параллельно)
  const tPromStart = performance.now();
  await Promise.all(
    Array.from({ length: iterations }, async (_, i) => {
      const file = path.join(dir, `prom_${i}.txt`);
      await fsp.writeFile(file, `Promise payload #${i}`, 'utf8');
      await fsp.readFile(file, 'utf8');
      await fsp.unlink(file);
    })
  );
  const promMs = performance.now() - tPromStart;

  fs.rmSync(dir, { recursive: true, force: true });

  console.log(`Синхронно (fs.*Sync):       ${syncMs.toFixed(2)} мс`);
  console.log(`Колбэки (fs.*, parallel):   ${cbMs.toFixed(2)} мс`);
  console.log(`Промисы (fs/promises):      ${promMs.toFixed(2)} мс`);

  return { syncMs, cbMs, promMs };
}

if (require.main === module) {
  runBenchmark().catch((err) => {
    console.error('Ошибка бенчмарка:', err);
    process.exit(1);
  });
}

module.exports = { runBenchmark };
