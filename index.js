// 1. REQUERIR LAS LIBRERÍAS
const express = require('express');
const path = require('path');
// Importamos la conexión a la base de datos que configuramos en db.js
const db = require('./db');

// 2. INICIALIZAR LA APP Y DEFINIR EL PUERTO
const app = express();
const PORT = process.env.PORT || 5000; // Puedes usar cualquier puerto libre, 3000 es un estándar.

// 3. CONFIGURAR MIDDLEWARE
// Middleware para entender los datos de formularios (como el nuestro)
app.use(express.urlencoded({ extended: true }));
// Middleware para servir archivos estáticos (nuestro HTML, CSS) desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// 4. DEFINIR LAS RUTAS DE LA APLICACIÓN

// Ruta principal que muestra el formulario (aunque express.static ya lo hace, es bueno saberlo)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Ruta que recibe los datos del formulario. Debe ser la misma que el 'action' del <form>
app.post('/registrar-usuario', async (req, res) => {
    console.log('Datos recibidos del formulario:', req.body);

    // Desestructuramos los datos del cuerpo de la petición (req.body)
    // Los nombres deben coincidir con los atributos 'name' de tus inputs en el HTML
    const { nombreUsuario, correoElectronico, mensajeUsuario } = req.body;

    // Validación simple para asegurar que los datos principales no estén vacíos
    if (!nombreUsuario ||!correoElectronico) {
        return res.status(400).send('El nombre y el correo son obligatorios.');
    }

    try {
        // Creamos la consulta SQL para insertar los datos en la tabla 'usuarios'
        const sql = 'INSERT INTO usuarios (nombreUsuario, correoElectronico, mensajeUsuario) VALUES (?,?,?)';

        // Ejecutamos la consulta usando nuestra conexión de db.js
        // Pasamos los valores en un array para evitar inyección SQL
        const [result] = await db.query(sql, [nombreUsuario, correoElectronico, mensajeUsuario]);

        console.log('Usuario insertado con éxito. ID:', result.insertId)

        // Enviamos una respuesta de éxito al cliente (al navegador)
        res.sendFile(path.join(__dirname, 'public', 'gracias.html'));

    } catch (error) {
        // Si hay un error con la base de datos, lo capturamos
        console.error('Error al insertar en la base de datos:', error);
        res.status(500).send('Error interno del servidor. No se pudieron guardar los datos.');
    }
});

// 5. INICIAR EL SERVIDOR
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});