// Autor: Andres Capera - ADSO
const app = require('./src/app');
require('./src/config/sqliteDb');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor Momento 2 (SQLite) corriendo en http://localhost:${PORT}`);
});
