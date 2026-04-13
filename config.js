const mysql = require('mysql2');
// const app = require("./app");

const pool = mysql.createPool({
    host: 'localhost',
    user: 'adminDB',
    password: '',
    database: 'shop_db',
});
module.exports = pool.promise();