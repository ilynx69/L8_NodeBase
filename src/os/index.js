const os = require('os');
require('dotenv').config();

const showOsInfo = () => {
    console.log({
        платформа: os.platform(),
        свободная_память: (os.freemem() / (1024**3)).toFixed(2) + " GB",
        директория: os.homedir(),
        имя_хоста: os.hostname(),
        сеть: os.networkInterfaces()
    });
};

const checkMemory = () => {
    const isMoreThan4GB = os.freemem() > 4 * 1024 * 1024 * 1024;
    console.log(`Свободной памяти > 4GB? ${isMoreThan4GB}`);
};

if (process.env.MODE === 'admin') {
    showOsInfo();
} else {
    console.log("Доступ к инфо ОС запрещен (нужен MODE=admin)");
}
checkMemory();