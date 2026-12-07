const fs = require('fs');
const path = require('path');

/**
 * Подписывается на события сервера и асинхронно записывает их в logs.txt
 * Формат: [ВРЕМЯ] СОБЫТИЕ: ДАННЫЕ
 */
function setupLogger(app, logFilePath = path.join(__dirname, 'logs.txt')) {
  const writeLog = (eventName, data) => {
    const timestamp = new Date().toISOString();
    const serialized = typeof data === 'object' ? JSON.stringify(data) : String(data);
    const line = `[${timestamp}] ${eventName}: ${serialized}\n`;

    fs.appendFile(logFilePath, line, 'utf8', (err) => {
      if (err) {
        console.error('Ошибка записи лога:', err.message);
      }
    });
  };

  app.on('server:started', (port) => writeLog('server:started', `port=${port}`));
  app.on('server:stopped', () => writeLog('server:stopped', 'stopped'));
  app.on('request:received', (reqInfo) => writeLog('request:received', reqInfo));
}

module.exports = { setupLogger };
