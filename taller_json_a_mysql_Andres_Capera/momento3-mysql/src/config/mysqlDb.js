// Autor: Andres Capera - ADSO
const mysql = require('mysql2/promise');
require('dotenv').config();

// Configuracion del pool de conexiones a MySQL
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'taller_node',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Crea la tabla productos si aun no existe en la base de datos
const initDB = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS productos (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nombre VARCHAR(255) NOT NULL,
      precio DECIMAL(10,2) NOT NULL,
      stock INT DEFAULT 0
    )
  `;
  await pool.query(query);
  console.log('Conexion a MySQL establecida y tabla productos verificada');
};

module.exports = { pool, initDB };
