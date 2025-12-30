const loader = require('./src/modules/dataLoader');
const sorter = require('./src/modules/sorter');
const fsys = require('./src/modules/fsModule');
const path = require('path');

async function run() {
    console.log(`ТЕКУЩИЙ РЕЖИМ: ${process.env.MODE}`);
    const { data, error } = await loader('https://jsonplaceholder.typicode.com/users');
    
    if (error) return console.log("Ошибка загрузки");

    const names = sorter(data.map(u => u.name));
    const emails = data.map(u => u.email);

    fsys.makeDir('users');
    fsys.write(path.join('users', 'names.txt'), names.join('\n'));
    fsys.write(path.join('users', 'emails.txt'), emails.join('\n'));

    console.log("УСПЕХ! Данные сохранены в /users");
}
run();