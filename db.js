
const mysql = require('mysql2');
const connection = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '1234', 
    database: 'portfolio_db'
});

console.log("Conectado ao Pool do MySQL");

module.exports = connection.promise();