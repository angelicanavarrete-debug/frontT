function TablaEnvios({ envios }) {

  return (

    <div className="tabla-container">

      <table>

        <thead>

          <tr>

            <th>Cliente</th>
            <th>Salida</th>
            <th>Llegada</th>
            <th>Fecha</th>
            <th>Peso</th>
            <th>Valor</th>
            <th>Conductor</th>
            <th>Vehículo</th>
            <th>Placa</th>
            <th>Recibe</th>

          </tr>

        </thead>

        <tbody>

          {

            envios.map((envio, index) => (

              <tr key={index}>

                <td>{envio.cliente}</td>
                <td>{envio.ciudadSalida}</td>
                <td>{envio.ciudadLlegada}</td>
                <td>{envio.fecha}</td>
                <td>{envio.peso} kg</td>
                <td>${envio.valor}</td>
                <td>{envio.conductor}</td>
                <td>{envio.carro}</td>
                <td>{envio.placa}</td>
                <td>{envio.recibe}</td>

              </tr>

            ))

          }

        </tbody>

      </table>

    </div>
  )
}

export default TablaEnvios