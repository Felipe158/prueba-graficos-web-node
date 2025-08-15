const express = require('express');
const axios = require('axios');
const router = express.Router();
const { spawn } = require('child_process');
const pythonProcess = spawn('python3', ['script.py']);


// Ejemplo: precios de criptos desde CoinGecko
router.get('/crypto', async (req, res) => {
    try {
        const { data } = await axios.get(
            'https://api.coingecko.com/api/v3/simple/price',
            {
                params: {
                    ids: 'bitcoin,ethereum',
                    vs_currencies: 'usd'
                }
            }
        );
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Error obteniendo datos de criptomonedas' });
    }
});

// Ejemplo: tasas de cambio desde ExchangeRate API
router.get('/forex', async (req, res) => {
    try {
        const { data } = await axios.get(
            `https://open.er-api.com/v6/latest/USD`
        );
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Error obteniendo tasas de cambio' });
    }
});

// Ejemplo: llamada a Python
router.get('/python', (req, res) => {
    const pythonProcess = spawn('python3', ['./routes/script.py']); // Ajustá la ruta si está en otra carpeta

    let output = '';
    let errorOutput = '';

    pythonProcess.stdout.on('data', (data) => {
        output += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
        errorOutput += data.toString();
    });

    pythonProcess.on('close', (code) => {
        if (code === 0) {
            try {
                const jsonData = JSON.parse(output);
                res.json(jsonData);
            } catch (err) {
                res.status(500).json({ error: 'Salida de Python no es JSON válido', detalles: output });
            }
        } else {
            res.status(500).json({ error: 'Error ejecutando Python', detalles: errorOutput });
        }
    });
});


/*
router.get('/python', async (req, res) => {
    try {
            
            pythonProcess.stdout.on('data', (data) => {
            console.log(`Salida de Python: ${data}`);
            });

            pythonProcess.stderr.on('data', (data) => {
            console.error(`Error de Python: ${data}`);
            });

            pythonProcess.on('close', (code) => {
            console.log(`Proceso de Python terminado con código ${code}`);
            });
        
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Error obteniendo datos de python' });
    }
});
*/

module.exports = router;
