const bcrypt = require('bcrypt');

async function start() {
    console.log("Шифрование 13 паролей...");
    const tasks = Array(13).fill('pass123').map(async (_, i) => {
        const s = Date.now();
        await bcrypt.hash('pass123', 10);
        console.log(`Пароль ${i + 1}: ${Date.now() - s}ms`);
    });
    await Promise.all(tasks);
    console.log("Вывод: Время увеличивается порциями из-за ограничения пула потоков libuv (по 4 задачи).");
}
start();