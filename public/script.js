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


    // Python
    const response = await fetch('/api/python');
    if (!response.ok) throw new Error('Error en la respuesta del servidor');
    console.log(response)
    const dataJson = await response.json();
    console.log(dataJson)
    document.getElementById('python').innerHTML = `
        <div class="card">
            <h3>Nombre: ${dataJson.nombre}</h3>
            <h3>Edad: ${dataJson.edad}</h3>
        </div>
    `;
}

cargarDatos();
