const http = require('http');
const EventEmitter = require('events');
const { setupLogger } = require('./logger');
const { OrderHandler } = require('./orderHandler');

/**
 * Событийно-ориентированный HTTP-сервер
 */
class AppServer extends EventEmitter {
  constructor(orderDelayMs = 2000) {
    super();
    this.server = null;
    this.orderHandler = new OrderHandler(orderDelayMs);

    this.on('server:started', (port) => {
      console.log(`🚀 Сервер запущен на порту ${port}`);
    });

    this.on('request:received', ({ method, url }) => {
      console.log(`📨 Получен запрос: ${method} ${url}`);
    });

    this.on('server:stopped', () => {
      console.log('🛑 Сервер остановлен');
    });
  }

  start(port = 3000) {
    return new Promise((resolve) => {
      this.server = http.createServer((req, res) => {
        this.emit('request:received', { url: req.url, method: req.method });

        const orderMatch = req.url.match(/^\/order\/([^/]+)$/);
        if (req.method === 'GET' && orderMatch) {
          const orderId = orderMatch[1];
          this.orderHandler.processOrder(orderId);
          res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end(`Обработка заказа #${orderId} запущена`);
          return;
        }

        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Hello from Event-Driven Server!');
      });

      this.server.listen(port, () => {
        this.emit('server:started', port);
        resolve(this.server);
      });
    });
  }

  stop() {
    return new Promise((resolve) => {
      if (!this.server) {
        resolve();
        return;
      }
      this.server.close(() => {
        this.emit('server:stopped');
        this.server = null;
        resolve();
      });
    });
  }
}

if (require.main === module) {
  const app = new AppServer();
  setupLogger(app);
  app.start(3000);

  // Эмуляция остановки через 10 секунд
  setTimeout(() => {
    app.stop();
  }, 10000);
}

module.exports = { AppServer };
