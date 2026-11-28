# Taller Práctico: De Archivos JSON a MySQL con Node.js

**Aprendiz:** Andres Capera  
**Programa:** Tecnólogo en Análisis y Desarrollo de Software (ADSO) - SENA  

## Estructura de Entrega

El proyecto está dividido en las tres carpetas independientes solicitadas en el taller, manteniendo la arquitectura descentralizada (**Rutas → Controladores → Modelos**):

- `momento1-json/`: Persistencia local en `data/productos.json` usando `fs/promises`.
- `momento2-sqlite/`: Persistencia relacional ligera en `data/productos.db` usando `better-sqlite3` en modo WAL.
- `momento3-mysql/`: Persistencia cliente-servidor en MySQL usando `mysql2/promise` (Pool de conexiones), variables de entorno (`.env` / `.env.example`) y script SQL en `database/taller_node.sql`.

## Instrucciones de Ejecución

Entra a la carpeta del momento que desees probar e instala sus dependencias:

### Momento 1 (JSON)
```bash
cd momento1-json
npm install
npm run dev
```

### Momento 2 (SQLite)
```bash
cd momento2-sqlite
npm install
npm run dev
```

### Momento 3 (MySQL)
1. Inicia Apache y MySQL en XAMPP (o tu servidor MySQL local).
2. Ejecuta el script `momento3-mysql/database/taller_node.sql` en phpMyAdmin o MySQL Workbench para crear la base de datos `taller_node` (también se crea la tabla automáticamente al iniciar si la base de datos ya existe).
3. Ajusta las credenciales en `.env` si tienes contraseña en MySQL.
4. Instala dependencias y arranca el servidor:
```bash
cd momento3-mysql
npm install
npm run dev
```

## Endpoints Disponibles (Iguales en los 3 Momentos)

- `GET /api/productos` — Listar todos los productos
- `GET /api/productos/:id` — Obtener un producto por ID
- `POST /api/productos` — Crear un producto (`{"nombre": "...", "precio": 0, "stock": 0}`)
- `PUT /api/productos/:id` — Actualizar un producto existente
- `DELETE /api/productos/:id` — Eliminar un producto

## Reflexión Final del Taller

1. **¿Por qué es necesario usar un Pool de conexiones en MySQL?**  
   Abrir y cerrar una conexión TCP con el servidor MySQL por cada petición HTTP consume mucha memoria y tiempo. Un *Pool de conexiones* mantiene un conjunto de conexiones abiertas y reutilizables que se asignan a las solicitudes entrantes y se devuelven al pool al terminar, mejorando el rendimiento y evitando saturar la base de datos cuando hay varios usuarios concurrentes.

2. **¿Por qué son obligatorias las consultas parametrizadas (`?`)?**  
   Las consultas parametrizadas separan la estructura de la instrucción SQL de los datos enviados por el usuario. De esta forma, el motor MySQL trata los valores únicamente como datos literales y nunca como código SQL ejecutable, neutralizando ataques de Inyección SQL (SQL Injection).
