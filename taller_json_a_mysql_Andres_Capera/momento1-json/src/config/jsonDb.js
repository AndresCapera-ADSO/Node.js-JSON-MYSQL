// Autor: Andres Capera - ADSO
const fs = require('fs/promises');
const path = require('path');

// Ruta hacia el archivo JSON donde se guardan los productos
const filePath = path.join(process.cwd(), 'data', 'productos.json');

// Verifica que el archivo exista y tenga un arreglo valido
const asegurarArchivo = async () => {
  try {
    const stats = await fs.stat(filePath);
    if (stats.size === 0) {
      await fs.writeFile(filePath, '[]', 'utf-8');
    }
  } catch {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, '[]', 'utf-8');
  }
};

// Lee los datos del disco limpiando posibles caracteres BOM
const leerDatos = async () => {
  await asegurarArchivo();
  const buffer = await fs.readFile(filePath);
  let texto = buffer.toString('utf-8');

  if (texto.charCodeAt(0) === 0xfeff || texto.charCodeAt(0) === 0xfffe) {
    texto = texto.slice(1);
  }

  if (texto.trim() === '') {
    return [];
  }

  try {
    return JSON.parse(texto);
  } catch (error) {
    console.error('Archivo JSON danado, reiniciando:', error.message);
    await fs.writeFile(filePath, '[]', 'utf-8');
    return [];
  }
};

// Guarda el arreglo actualizado en formato legible
const escribirDatos = async (datos) => {
  await fs.writeFile(filePath, JSON.stringify(datos, null, 2), 'utf-8');
};

const inicializarDB = async () => {
  await asegurarArchivo();
  console.log('Base de datos JSON lista en:', filePath);
};

module.exports = { inicializarDB, leerDatos, escribirDatos };
