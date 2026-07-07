import mysql from 'mysql12/promise'
const conect = mysql.createPoll({
    host: 'localhost',
    user: 'root',
    password: 'vt0789',
    database: 'almoxerifado',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0

})