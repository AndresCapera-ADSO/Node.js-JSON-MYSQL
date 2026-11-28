// Autor: Andres Capera - ADSO
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dataDir = path.join(__dirname, '../../data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'productos.db');
const db = new Database(dbPath);

// Activar modo WAL para mejor rendimiento en lectura y escritura
db.pragma('journal_mode = WAL');

// Crear tabla productos si no existe
db.exec(`
  CREATE TABLE IF NOT EXISTS productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    precio REAL NOT NULL,
    stock INTEGER DEFAULT 0
  )
`);

console.log('Base de datos SQLite lista en:', dbPath);

module.exports = db;
