function Formulario({

  cliente,
  setCliente,

  telefono,
  setTelefono,

  ciudadSalida,
  setCiudadSalida,

  ciudadLlegada,
  setCiudadLlegada,

  fecha,
  setFecha,

  peso,
  setPeso,

  conductor,
  setConductor,

  placa,
  setPlaca,

  carro,
  setCarro,

  recibe,
  setRecibe,

  guardarEnvio

}) {

  return (

    <form onSubmit={guardarEnvio} className="formulario">

      <h2>Datos del Cliente</h2>

      <input
        type="text"
        placeholder="Nombre del cliente"
        value={cliente}
        onChange={(e) => setCliente(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Teléfono"
        value={telefono}
        onChange={(e) => setTelefono(e.target.value)}
        required
      />

      <h2>Datos del Envío</h2>

      <input
        type="text"
        placeholder="Ciudad de salida"
        value={ciudadSalida}
        onChange={(e) => setCiudadSalida(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Ciudad de llegada"
        value={ciudadLlegada}
        onChange={(e) => setCiudadLlegada(e.target.value)}
        required
      />

      <input
        type="date"
        value={fecha}
        onChange={(e) => setFecha(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Peso del paquete"
        value={peso}
        onChange={(e) => setPeso(e.target.value)}
        required
      />

      <h2>Datos del Vehículo</h2>

      <input
        type="text"
        placeholder="Nombre del conductor"
        value={conductor}
        onChange={(e) => setConductor(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Placa del vehículo"
        value={placa}
        onChange={(e) => setPlaca(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Tipo de vehículo"
        value={carro}
        onChange={(e) => setCarro(e.target.value)}
        required
      />

      <h2>Persona que Recibe</h2>

      <input
        type="text"
        placeholder="Nombre de quien recibe"
        value={recibe}
        onChange={(e) => setRecibe(e.target.value)}
        required
      />

      <button type="submit">
        Registrar Envío
      </button>

    </form>
  )
}

export default Formulario