# Лабораторная работа №13: Исследование методов создания колбэков и промисов

**Студент:** Куксов Александр Денисович  
**Группа:** 477  
**Вариант:** 13

## Реализованные файлы
1. `fileOperations.js` + `test-callbacks.js` — файловый менеджер на колбэках.
2. `fileOperationsPromises.js` + `test-promises.js` — файловый менеджер на промисах (`util.promisify` и `async/await`).
3. `fileOperationsHybrid.js` — гибридный модуль с поддержкой как колбэков, так и промисов, а также с защитой путей и обработкой ошибок.
4. `benchmark.js` — сравнение производительности синхронных, колбэк- и промис-операций.
5. `test-all.js` — комплексное тестирование всех заданий.

## Запуск
```bash
npm test
npm run callbacks
npm run promises
npm run benchmark
```

## Скриншоты поэтапного выполнения

### Шаг 1: callbacks
![Шаг 1](screenshots/step_01_callbacks.png)

### Шаг 2: promises
![Шаг 2](screenshots/step_02_promises.png)

### Шаг 3: hybrid module
![Шаг 3](screenshots/step_03_hybrid_module.png)

### Шаг 4: benchmark
![Шаг 4](screenshots/step_04_benchmark.png)

### Шаг 5: test all
![Шаг 5](screenshots/step_05_test_all.png)
