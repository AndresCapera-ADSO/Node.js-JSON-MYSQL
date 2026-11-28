// Autor: Andres Capera - ADSO
const db = require('../config/sqliteDb');

const getAll = async () => {
  return db.prepare('SELECT * FROM productos').all();
};

const getById = async (id) => {
  const stmt = db.prepare('SELECT * FROM productos WHERE id = ?');
  return stmt.get(id) || null;
};

const create = async (producto) => {
  if (!producto || typeof producto !== 'object' || Array.isArray(producto)) {
    const err = new Error('Se esperaba un objeto con nombre y precio');
    err.status = 400;
    throw err;
  }

  const { nombre, precio, stock } = producto;

  if (!nombre || precio === undefined) {
    const err = new Error('nombre y precio son obligatorios');
    err.status = 400;
    throw err;
  }

  const precioNum = Number(precio);
  const stockNum = Number(stock ?? 0);

  const stmt = db.prepare('INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)');
  const info = stmt.run(nombre, precioNum, stockNum);

  return {
    id: Number(info.lastInsertRowid),
    nombre,
    precio: precioNum,
    stock: stockNum,
  };
};

const update = async (id, datos) => {
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) {
    const err = new Error('Se esperaba un objeto con los datos a actualizar');
    err.status = 400;
    throw err;
  }

  const existente = await getById(id);
  if (!existente) {
    return null;
  }

  const nombre = datos.nombre !== undefined ? datos.nombre : existente.nombre;
  const precio = datos.precio !== undefined ? Number(datos.precio) : existente.precio;
  const stock = datos.stock !== undefined ? Number(datos.stock) : existente.stock;

  const stmt = db.prepare('UPDATE productos SET nombre = ?, precio = ?, stock = ? WHERE id = ?');
  stmt.run(nombre, precio, stock, id);

  return {
    id: existente.id,
    nombre,
    precio,
    stock,
  };
};

const remove = async (id) => {
  const stmt = db.prepare('DELETE FROM productos WHERE id = ?');
  const info = stmt.run(id);
  return info.changes > 0;
};

module.exports = { getAll, getById, create, update, remove };
