const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { AppServer } = require('./index');
const { setupLogger } = require('./logger');
const { calculatePi } = require('./orderHandler');
const { UserTracker } = require('./userTracker');

async function runTests() {
  console.log('=== Тестирование Лабораторной работы №12 ===\n');

  const logPath = path.join(__dirname, 'logs.txt');
  if (fs.existsSync(logPath)) fs.unlinkSync(logPath);

  // 1 & 2 & 3. AppServer, Logger, OrderHandler
  console.log('--- 1-3. AppServer, Logger и OrderHandler ---');
  const app = new AppServer(100);
  setupLogger(app, logPath);

  const port = 3012;
  await app.start(port);

  const resHello = await fetch(`http://localhost:${port}/`);
  const helloText = await resHello.text();
  assert.strictEqual(resHello.status, 200);
  assert.strictEqual(helloText, 'Hello from Event-Driven Server!');

  const orderPromise = new Promise((resolve) => {
    app.orderHandler.once('order:complete', resolve);
  });

  const resOrder = await fetch(`http://localhost:${port}/order/42`);
  assert.strictEqual(resOrder.status, 200);
  const completedOrder = await orderPromise;
  assert.strictEqual(completedOrder.orderId, '42');
  assert.ok(completedOrder.sum >= 100 && completedOrder.sum <= 1000);
  assert.strictEqual(calculatePi(7), '3.1415926');

  await app.stop();
  await new Promise((r) => setTimeout(r, 100));

  const logContent = fs.readFileSync(logPath, 'utf8');
  assert.ok(logContent.includes('server:started'), 'В logs.txt должно быть событие server:started');
  assert.ok(logContent.includes('request:received'), 'В logs.txt должно быть событие request:received');
  assert.ok(logContent.includes('server:stopped'), 'В logs.txt должно быть событие server:stopped');

  // 4. Event Loop Demo
  console.log('\n--- 4. Event Loop Demo ---');
  const demoOutput = execSync('node event-loop-demo.js', { cwd: __dirname, encoding: 'utf8' });
  console.log(demoOutput.trim());
  const lines = demoOutput.trim().split(/\r?\n/);
  assert.strictEqual(lines[0], '5. Синхронный код');
  assert.strictEqual(lines[1], '3. process.nextTick');
  assert.strictEqual(lines[2], '4. Promise.then');

  // 5. UserTracker
  console.log('\n--- 5. UserTracker ---');
  const tracker = new UserTracker();
  const evt = tracker.trackAction('student_13', 'submit_lab', { group: '477', variant: 13 });
  assert.strictEqual(evt.userId, 'student_13');
  assert.strictEqual(evt.action, 'submit_lab');
  assert.ok(evt.id && evt.timestamp);

  console.log('✅ Все тесты ЛР12 успешно пройдены!');
}

runTests().catch((err) => {
  console.error('❌ Ошибка в тестах ЛР12:', err);
  process.exit(1);
});
