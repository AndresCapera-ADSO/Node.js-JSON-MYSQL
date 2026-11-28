// Autor: Andres Capera - ADSO
require('dotenv').config();
const app = require('./src/app');
const { initDB } = require('./src/config/mysqlDb');

const PORT = process.env.PORT || 3000;

const start = async () => {
  try {
    await initDB();
    app.listen(PORT, () => {
      console.log(`Servidor Momento 3 (MySQL) corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar el servidor con MySQL:', error.message);
    process.exit(1);
  }
};

start();
