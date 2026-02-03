const mysql = require ('mysql2/promise')

const conexion = mysql.createPool({
host: 'localhost',
user:'root',
password: 'Alanna190920',
database: 'inventario'
});

module.exports = conexion;