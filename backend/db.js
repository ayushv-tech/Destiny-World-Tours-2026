const mysql = require('mysql2');

const db = mysql.createConnection({
    allowPublicKeyRetrieval: true,
    host: 'localhost',
    user: 'root',
    password: 'ayush12345',
    database: 'destiny_world_tours'
});

db.connect((err) => {
    if (err) {
        console.log('Database connection failed:', err);
    } else {
        console.log('MySQL Database Connected Successfully!');
    }
});

module.exports = db;