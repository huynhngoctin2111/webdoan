const mysql = require('mysql2');

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "1234567890",
    database: "webdoannhanh"
});

module.exports = db;


// kết nối database ở đây
