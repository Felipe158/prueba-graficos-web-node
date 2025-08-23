const { InfluxDB, Point } = require('@influxdata/influxdb-client')

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('Cliente conectado')

    // Configuración de Influx
    const url = 'http://localhost:8086'
    const token = 'YjaYRt1d8hSb3eptBdWy87e4mCiug5Hhib1WW3we9DlNcG0KpHrzsOMOPwbfSpOQ_QiI9YBPmyBhADrtOgYIkw=='
    const org = 'mi_org'
    const bucket = 'mi_bucket'

    const client = new InfluxDB({ url, token })
    const queryApi = client.getQueryApi(org)

    // Definimos la consulta Flux
    const query = `
      from(bucket: "${bucket}")
        |> range(start: -30s)
        |> filter(fn: (r) => r._measurement == "temperatura")
    `

    // Ejecutamos la consulta
    let results = []


setInterval(() => {
    queryApi.queryRows(query, {
      next(row, tableMeta) {
        const o = tableMeta.toObject(row)
        console.log(`${o._time} ${o.sensor}: ${o._value}`)
        results.push({
          time: o._time,
          sensor: o.sensor,
          value: o._value
        })
      },
      error(err) {
        console.error('Error en query:', err)
        socket.emit('errorInflux', { error: err.message })
      },
      complete() {
        console.log('Lectura completa ✅')
        // Enviar todo el array de resultados como JSON al cliente
        socket.emit('nuevosDatosINFLUX', results)
        results = []
      }
    })
    }, 5000) // cada 5 segundos

    socket.on('disconnect', () => {
      console.log('Cliente desconectado')
    })




  })
}
