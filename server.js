const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const http = require('http');
const { Server } = require('socket.io');
const sockets = require('./sockets');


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


// UDP
const dgram = require('dgram');
const udpServer = dgram.createSocket('udp4');

udpServer.on('listening', () => {
    const address = udpServer.address();
    console.log(`Servidor UDP escuchando en ${address.address}:${address.port}`);
});

udpServer.on('message', (msg, rinfo) => {
    console.log(`Mensaje de ${rinfo.address}:${rinfo.port} → ${msg}`);
    try {
        const jsonData = JSON.parse(msg.toString());
        io.emit('nuevosDatosUDP', jsonData);
    } catch (err) {
        console.error('Error parseando UDP:', err);
    }
});

udpServer.bind(5000);



server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
