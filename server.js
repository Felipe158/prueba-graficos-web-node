const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const http = require('http');

dotenv.config();
const app = express();
const server = http.createServer(app)

const PORT = process.env.PORT || 3000;

// Middleware para servir archivos estáticos (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));



// Rutas API
const apiRoutes = require('./routes/api');
app.use('/api', apiRoutes);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
