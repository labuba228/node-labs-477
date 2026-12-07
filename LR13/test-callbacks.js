const FileManager = require('./fileOperations');

const fileManager = new FileManager('./test-data');

console.log('=== ТЕСТИРОВАНИЕ КОЛБЭКОВ ===\n');

// 1. Создание файла
console.log('1. Создание файла...');
fileManager.createFile('test1.txt', 'Привет, мир!', (err, filePath) => {
  if (err) {
    console.error(' ❌ Ошибка создания:', err.message);
    return;
  }
  console.log(` ✅ Файл создан: ${filePath}`);

  // 2. Чтение файла (вложенный колбэк)
  console.log('\n2. Чтение файла...');
  fileManager.readFile('test1.txt', (err2, content) => {
    if (err2) {
      console.error(' ❌ Ошибка чтения:', err2.message);
      return;
    }
    console.log(` ✅ Содержимое: "${content}"`);

    // 3. Получение статистики (ещё глубже)
    console.log('\n3. Получение статистики...');
    fileManager.getFileStats('test1.txt', (err3, stats) => {
      if (err3) {
        console.error(' ❌ Ошибка статистики:', err3.message);
        return;
      }
      console.log(' ✅ Статистика:');
      console.log(` Размер: ${stats.size} байт`);
      console.log(` Создан: ${stats.created}`);
      console.log(` Изменён: ${stats.modified}`);

      // 4. Создание второго файла
      console.log('\n4. Создание второго файла...');
      fileManager.createFile('test2.txt', 'Второй файл для демонстрации', (err4, filePath2) => {
        if (err4) {
          console.error(' ❌ Ошибка создания второго файла:', err4.message);
          return;
        }
        console.log(` ✅ Второй файл создан: ${filePath2}`);

        // 5. Список файлов
        console.log('\n5. Список файлов...');
        fileManager.listFiles((err5, files) => {
          if (err5) {
            console.error(' ❌ Ошибка получения списка:', err5.message);
            return;
          }
          console.log(' ✅ Файлы в директории:');
          files.forEach((file) => console.log(` - ${file}`));

          // 6. Удаление файлов (самый глубокий уровень)
          console.log('\n6. Очистка...');
          fileManager.deleteFile('test1.txt', (err6) => {
            if (err6) {
              console.error(' ❌ Ошибка удаления test1.txt:', err6.message);
              return;
            }
            console.log(' ✅ test1.txt удалён');

            fileManager.deleteFile('test2.txt', (err7) => {
              if (err7) {
                console.error(' ❌ Ошибка удаления test2.txt:', err7.message);
                return;
              }
              console.log(' ✅ test2.txt удалён');
              console.log('\n✅ Все операции завершены!');
              console.log('⚠️ Обратите внимание на глубину вложенности колбэков!');
            });
          });
        });
      });
    });
  });
});
