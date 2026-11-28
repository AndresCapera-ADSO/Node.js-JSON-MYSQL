// Autor: Andres Capera - ADSO
const { leerDatos, escribirDatos } = require('../config/jsonDb');

const getAll = async () => {
  return await leerDatos();
};

const getById = async (id) => {
  const productos = await leerDatos();
  return productos.find((p) => p.id === String(id)) || null;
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

  const productos = await leerDatos();

  const nuevo = {
    id: Date.now().toString(),
    nombre,
    precio: Number(precio),
    stock: Number(stock ?? 0),
  };

  productos.push(nuevo);
  await escribirDatos(productos);

  return nuevo;
};

const update = async (id, datos) => {
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) {
    const err = new Error('Se esperaba un objeto con los datos a actualizar');
    err.status = 400;
    throw err;
  }

  const productos = await leerDatos();
  const index = productos.findIndex((p) => p.id === String(id));

  if (index === -1) {
    return null;
  }

  const actualizado = {
    ...productos[index],
    nombre: datos.nombre !== undefined ? datos.nombre : productos[index].nombre,
    precio: datos.precio !== undefined ? Number(datos.precio) : productos[index].precio,
    stock: datos.stock !== undefined ? Number(datos.stock) : productos[index].stock,
    id: productos[index].id,
  };

  productos[index] = actualizado;
  await escribirDatos(productos);

  return actualizado;
};

const remove = async (id) => {
  const productos = await leerDatos();
  const filtrados = productos.filter((p) => p.id !== String(id));

  if (filtrados.length === productos.length) {
    return false;
  }

  await escribirDatos(filtrados);
  return true;
};

module.exports = { getAll, getById, create, update, remove };
