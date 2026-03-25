// 1. Requerir la librería mysql2
const mysql = require('mysql2');

// 2. Crear el "pool" de conexiones a la base de datos
// Un pool es más eficiente que una única conexión porque gestiona y reutiliza
// conexiones, evitando el coste de abrir y cerrar una nueva cada vez.
const pool = mysql.createPool({
    host: 'localhost',         // Dirección del servidor de la base de datos (XAMPP usa 'localhost' por defecto)
    user: 'root',              // Usuario de la base de datos (XAMPP usa 'root' por defecto)
    password: '',              // Contraseña del usuario (en XAMPP por defecto es vacía)
    database: 'formulario' // ¡IMPORTANTE! El nombre de la base de datos que creaste en phpMyAdmin
});

// 3. (Opcional pero muy recomendado) Comprobar si la conexión fue exitosa
// Esto te avisará en la consola si Node.js pudo conectarse a XAMPP.
pool.getConnection((err, connection) => {
    if (err) {
        if (err.code === 'PROTOCOL_CONNECTION_LOST') {
            console.error('La conexión con la base de datos fue cerrada.');
        }
        if (err.code === 'ER_CON_COUNT_ERROR') {
            console.error('La base de datos tiene demasiadas conexiones.');
        }
        if (err.code === 'ECONNREFUSED') {
            console.error('La conexión con la base de datos fue rechazada. ¿Está XAMPP corriendo?');
        }
        if (err.code === 'ER_BAD_DB_ERROR') {
            console.error('La base de datos especificada no existe. Créala en phpMyAdmin.');
        }
    }

    if (connection) {
        // Si la conexión es exitosa, la libera para que pueda ser usada por otros.
        console.log('¡Conexión exitosa a la base de datos MySQL!');
        connection.release();
    }

    return;
});

// 4. Exportar el pool para poder usarlo en otros archivos (como tu archivo principal del servidor)
// Usamos .promise() para poder utilizar `async/await`, que es la forma moderna y más limpia de trabajar.
module.exports = pool.promise();