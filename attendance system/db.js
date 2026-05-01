// const mysql = require('mysql2');
// 
// const pool = mysql.createPool({
//   host: 'localhost',
//   port: 3306,            // ✅ Corrected port
//   user: 'root',
//   password: '',          // ✅ Blank password for XAMPP
//   database: 'gym',
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0
// });
// 
// // Optional: test connection
// pool.query('SELECT 1', (err) => {
//   if (err) {
//     console.error('Database connection failed:', err);
//   } else {
//     console.log('✅ MySQL pool is ready');
//   }
// });
// 
// module.exports = pool;

