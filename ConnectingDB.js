

require('dotenv').config();
const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: process.env.DB_PASSWORD,
  database: 'odoo',
  port: process.env.DB_PORT || 3306,
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL as id', connection.threadId);

  connection.query('SELECT * FROM assets', (err, results) => {
    if (err) throw err;
    console.log(results);
    connection.end(); // now called only after query finishes
  });
});