async function cargarDatos() {
    // Criptomonedas
    const cryptoRes = await fetch('/api/crypto');
    const cryptoData = await cryptoRes.json();
    document.getElementById('crypto').innerHTML = `
        <div class="card">
            <h3>Bitcoin: $${cryptoData.bitcoin.usd}</h3>
            <h3>Ethereum: $${cryptoData.ethereum.usd}</h3>
        </div>
    `;

    // Tasas de cambio
    const forexRes = await fetch('/api/forex');
    const forexData = await forexRes.json();
    document.getElementById('forex').innerHTML = `
        <div class="card">
            <h3>USD/EUR: ${forexData.rates.EUR}</h3>
            <h3>USD/ARS: ${forexData.rates.ARS}</h3>
        </div>
    `;

    // Python (datos iniciales)
    const response = await fetch('/api/python');
    if (!response.ok) throw new Error('Error en la respuesta del servidor');
    const dataJson = await response.json();
    document.getElementById('python').innerHTML = `
        <div class="card">
            <h3>Nombre: ${dataJson.nombre}</h3>
            <h3>Edad: ${dataJson.edad}</h3>
        </div>
    `;
}

//let liveChart; // global

window.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('liveChart').getContext('2d');
    const liveChart = new Chart(ctx, {
        type: 'line',   // tipo de gráfico: línea
        data: {
            labels: [], // eje X, inicialmente vacío
            datasets: [{
                label: 'Valor desde Python', // nombre de la línea
                data: [],                     // eje Y, inicialmente vacío
                borderColor: 'blue',
                backgroundColor: 'rgba(0,0,255,0.2)',
                fill: true
            }]// Podria definir mas datasets para graficar mas lineas
        },
        options: {
            responsive: true,
            animation: false, // desactiva animaciones para tiempo real
            scales: {
                x: { title: { display: true, text: 'Tiempo' } },
                y: { title: { display: true, text: 'Valor' } }
            }
        }
    });

    const socket = io(); // es una función global proporcionada por Socket.IO (cliente).

    socket.on('nuevosDatos', (dato) => {//.on('evento', callback) escucha un evento emitido por el servidor.
        const tiempo = new Date().toLocaleTimeString();
        liveChart.data.labels.push(tiempo);//eje x. push agrega un nuevo valor al final de la serie
        liveChart.data.datasets[0].data.push(dato.valor);//eje y

        if (liveChart.data.labels.length > 10) {
            liveChart.data.labels.shift();
            liveChart.data.datasets[0].data.shift();
        }

        liveChart.update();
    });





    const ctx1 = document.getElementById('liveChartUDP').getContext('2d');
    const liveChartUDP = new Chart(ctx1, {
        type: 'line',   // tipo de gráfico: línea
        data: {
            labels: [], // eje X, inicialmente vacío
            datasets: [{
                label: 'Valor desde Python', // nombre de la línea
                data: [],                     // eje Y, inicialmente vacío
                borderColor: 'blue',
                backgroundColor: 'rgba(0,0,255,0.2)',
                fill: true
            }]// Podria definir mas datasets para graficar mas lineas
        },
        options: {
            responsive: true,
            animation: false, // desactiva animaciones para tiempo real
            scales: {
                x: { title: { display: true, text: 'Tiempo' } },
                y: { title: { display: true, text: 'Valor' } }
            }
        }
    });
    socket.on('nuevosDatosUDP', (data) => {
        //console.log('Datos recibidos del servidor UDP:', data);

        // Suponiendo que el gráfico ya está creado
        liveChartUDP.data.labels.push(new Date().toLocaleTimeString());
        liveChartUDP.data.datasets[0].data.push(data.valor);

        if (liveChartUDP.data.labels.length > 10) {
            liveChartUDP.data.labels.shift();
            liveChartUDP.data.datasets[0].data.shift();
        }

    liveChartUDP.update();

    });



    const ctx2 = document.getElementById('liveChartINFLUX').getContext('2d');
    const liveChartINFLUX = new Chart(ctx2, {
        type: 'line',   // tipo de gráfico: línea
        data: {
            labels: [], // eje X, inicialmente vacío
            datasets: [{
                label: 'Valor desde Influx', // nombre de la línea
                data: [],                     // eje Y, inicialmente vacío
                borderColor: 'blue',
                backgroundColor: 'rgba(0,0,255,0.2)',
                fill: true
            }]// Podria definir mas datasets para graficar mas lineas
        },
        options: {
            responsive: true,
            animation: false, // desactiva animaciones para tiempo real
            scales: {
                x: { title: { display: true, text: 'Tiempo' } },
                y: { title: { display: true, text: 'Valor' } }
            }
        }
    });
    socket.on('nuevosDatosINFLUX', (data) => {
        console.log('Datos recibidos del servidor INFLUX:', data);

        // Supongamos que solo graficamos valores en orden de llegada
        const labels = data.map(d => new Date(d.time).toLocaleTimeString())
        const values = data.map(d => d.value)

        liveChartINFLUX.data.labels = labels
        liveChartINFLUX.data.datasets[0].data = values
        // // Suponiendo que el gráfico ya está creado
        // liveChartINFLUX.data.labels.push(new Date().toLocaleTimeString());
        // liveChartINFLUX.data.datasets[0].data.push(data.valor);

        // if (liveChartINFLUX.data.labels.length > 10) {
        //     liveChartINFLUX.data.labels.shift();
        //     liveChartINFLUX.data.datasets[0].data.shift();
        // }

    liveChartINFLUX.update();
    

});
});

cargarDatos();
