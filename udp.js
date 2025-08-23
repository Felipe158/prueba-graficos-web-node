// UDP
const dgram = require('dgram');
//const sockets = require('./sockets');

module.exports = (io) =>{
const udpServer = dgram.createSocket('udp4');

udpServer.on('listening', () => {
    const address = udpServer.address();
    console.log(`Servidor UDP escuchando en ${address.address}:${address.port}`);
});

udpServer.on('message', (msg, rinfo) => {
    //console.log(`Mensaje de ${rinfo.address}:${rinfo.port} → ${msg}`);
    try {
        const jsonData = JSON.parse(msg.toString());
        io.emit('nuevosDatosUDP', jsonData);
    } catch (err) {
        console.error('Error parseando UDP:', err);
    }
});

udpServer.bind(5000);



}
