import { useState } from "react"

import Formulario from "../components/Formulario"
import TablaEnvios from "../components/TablaEnvios"

function Inicio() {

  const [cliente, setCliente] = useState("")
  const [telefono, setTelefono] = useState("")
  const [ciudadSalida, setCiudadSalida] = useState("")
  const [ciudadLlegada, setCiudadLlegada] = useState("")
  const [fecha, setFecha] = useState("")
  const [peso, setPeso] = useState("")
  const [conductor, setConductor] = useState("")
  const [placa, setPlaca] = useState("")
  const [carro, setCarro] = useState("")
  const [recibe, setRecibe] = useState("")

  const [envios, setEnvios] = useState([])

  const guardarEnvio = (e) => {

    e.preventDefault()

    const valor = (peso / 5) * 15000

    const nuevoEnvio = {

      cliente,
      telefono,
      ciudadSalida,
      ciudadLlegada,
      fecha,
      peso,
      valor,
      conductor,
      placa,
      carro,
      recibe

    }

    setEnvios([...envios, nuevoEnvio])

    setCliente("")
    setTelefono("")
    setCiudadSalida("")
    setCiudadLlegada("")
    setFecha("")
    setPeso("")
    setConductor("")
    setPlaca("")
    setCarro("")
    setRecibe("")
  }

  return (

    <div className="container">

      <h1>TRANSPORTESEGURA</h1>

      <p className="subtitulo">
        Transporte seguro y rápido en toda Colombia
      </p>

      <Formulario

        cliente={cliente}
        setCliente={setCliente}

        telefono={telefono}
        setTelefono={setTelefono}

        ciudadSalida={ciudadSalida}
        setCiudadSalida={setCiudadSalida}

        ciudadLlegada={ciudadLlegada}
        setCiudadLlegada={setCiudadLlegada}

        fecha={fecha}
        setFecha={setFecha}

        peso={peso}
        setPeso={setPeso}

        conductor={conductor}
        setConductor={setConductor}

        placa={placa}
        setPlaca={setPlaca}

        carro={carro}
        setCarro={setCarro}

        recibe={recibe}
        setRecibe={setRecibe}

        guardarEnvio={guardarEnvio}

      />

      <h2 className="titulo-tabla">
        Historial de Envíos
      </h2>

      <TablaEnvios envios={envios} />

    </div>
  )
}

export default Inicio;