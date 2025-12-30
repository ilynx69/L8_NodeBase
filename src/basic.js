require('dotenv').config();
console.log("ИНФОРМАЦИЯ ИЗ .ENV");
console.log(`Студент: ${process.env.MY_NAME} ${process.env.MY_SURNAME}`);
console.log(`Группа: ${process.env.GROUP_NUM}, № в списке: ${process.env.LIST_NUM}`);