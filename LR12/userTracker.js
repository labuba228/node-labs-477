const EventEmitter = require('events');

/**
 * Задание 5: Кастомное событие 'user:action' со сложным объектом
 */
class UserTracker extends EventEmitter {
  constructor() {
    super();

    this.on('user:action', (eventData) => {
      console.log(`👤 Пользователь ${eventData.userId} совершил действие "${eventData.action}"`);
      console.log(`   Время: ${eventData.timestamp}`);
      console.log(`   ID события: ${eventData.id}`);
      console.log(`   Доп. данные: ${JSON.stringify(eventData.metadata)}\n`);
    });
  }

  trackAction(userId, action, metadata) {
    const payload = {
      userId,
      action,
      timestamp: new Date().toISOString(),
      metadata,
      id: Math.random().toString(36).slice(2, 11),
    };
    this.emit('user:action', payload);
    return payload;
  }
}

function runTrackerDemo() {
  const tracker = new UserTracker();
  tracker.trackAction('kuksov_477', 'login', { ip: '192.168.1.13', browser: 'Chrome' });
  tracker.trackAction('kuksov_477', 'view_lab', { lab: 12, variant: 13 });
  tracker.trackAction('admin', 'check_pr', { repo: 'node-lab-12', status: 'approved' });
}

if (require.main === module) {
  runTrackerDemo();
}

module.exports = { UserTracker, runTrackerDemo };
