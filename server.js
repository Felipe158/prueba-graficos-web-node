const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const http = require('http');
const { Server } = require('socket.io');
const sockets = require('./sockets');
const udp = require('./udp');
const influx = require('./DB/influx');


dotenv.config();
const app = express();
const server = http.createServer(app)
const io = new Server(server);


const PORT = process.env.PORT || 3000;

// Middleware para servir archivos estáticos (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));


// Rutas API
const apiRoutes = require('./routes/api');
app.use('/api', apiRoutes);


sockets(io); // Pasamos io al módulo que maneja WebSockets

// Levanta servidor UDP escuchando en el puerto 5000 
// y envia los datos
udp(io) 

influx(io)



server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
