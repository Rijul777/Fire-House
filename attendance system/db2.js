const mysql = require('mysql2');
const connection = mysql.createConnection({
//const connection = mysql.createPool({
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: '',
  database: 'gym',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
connection.connect(err => {
  if (err) throw err;
  console.log('MySQL Connected');
});
module.exports = connection;