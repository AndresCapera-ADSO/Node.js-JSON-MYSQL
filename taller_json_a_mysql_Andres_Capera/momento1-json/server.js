// Autor: Andres Capera - ADSO
const app = require('./src/app');
const { inicializarDB } = require('./src/config/jsonDb');

const PORT = process.env.PORT || 3000;

const start = async () => {
  try {
    await inicializarDB();
    app.listen(PORT, () => {
      console.log(`Servidor Momento 1 (JSON) corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error.message);
    process.exit(1);
  }
};

start();
