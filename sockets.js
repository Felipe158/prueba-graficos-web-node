const { spawn } = require('child_process');

module.exports = (io) => {
    io.on('connection', (socket) => {
        console.log('Cliente conectado');

        const pythonProcess = spawn('python3', ['routes/scriptSocket.py']);
        
        pythonProcess.stdout.on('data', (data) => {
            //console.log(data)
            try {
                const jsonData = JSON.parse(data.toString());
                socket.emit('nuevosDatos', jsonData);
                //console.log(data)
            } catch (e) {
                console.error('Error parsing JSON:', e);
            }
        });

        socket.on('disconnect', () => {
            console.log('Cliente desconectado');
            pythonProcess.kill();
        });
    });
};
