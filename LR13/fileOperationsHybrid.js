const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');

/**
 * Задание 3: Гибридный модуль, поддерживающий оба стиля (колбэки и промисы)
 * с валидацией и обработкой ошибок
 */
class FileManagerHybrid {
  constructor(baseDir = './test-data-hybrid') {
    this.baseDir = baseDir;
    if (!fs.existsSync(baseDir)) {
      fs.mkdirSync(baseDir, { recursive: true });
    }
  }

  _resolveSafePath(filename) {
    if (!filename || typeof filename !== 'string') {
      throw new TypeError('Имя файла должно быть непустой строкой');
    }
    const resolved = path.resolve(this.baseDir, filename);
    const baseResolved = path.resolve(this.baseDir);
    if (!resolved.startsWith(baseResolved + path.sep) && resolved !== baseResolved) {
      throw new Error('Запрещённый путь: выход за пределы базовой директории');
    }
    return resolved;
  }

  _withOptionalCallback(promiseFactory, callback) {
    if (callback !== undefined && typeof callback !== 'function') {
      throw new TypeError('Callback должен быть функцией');
    }

    const promise = Promise.resolve().then(promiseFactory);
    if (callback) {
      promise.then(
        (result) => callback(null, result),
        (err) => callback(err, null)
      );
      return undefined;
    }
    return promise;
  }

  createFile(filename, content, callback) {
    return this._withOptionalCallback(async () => {
      const filePath = this._resolveSafePath(filename);
      await fsp.writeFile(filePath, String(content), 'utf8');
      return filePath;
    }, callback);
  }

  readFile(filename, callback) {
    return this._withOptionalCallback(async () => {
      const filePath = this._resolveSafePath(filename);
      return await fsp.readFile(filePath, 'utf8');
    }, callback);
  }

  getFileStats(filename, callback) {
    return this._withOptionalCallback(async () => {
      const filePath = this._resolveSafePath(filename);
      const stats = await fsp.stat(filePath);
      return {
        size: stats.size,
        created: stats.birthtime,
        modified: stats.mtime,
        isFile: stats.isFile(),
      };
    }, callback);
  }

  deleteFile(filename, callback) {
    return this._withOptionalCallback(async () => {
      const filePath = this._resolveSafePath(filename);
      await fsp.unlink(filePath);
      return true;
    }, callback);
  }

  listFiles(callback) {
    return this._withOptionalCallback(async () => {
      const entries = await fsp.readdir(this.baseDir, { withFileTypes: true });
      return entries.filter((e) => e.isFile()).map((e) => e.name);
    }, callback);
  }
}

module.exports = FileManagerHybrid;
