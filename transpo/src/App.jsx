import { useState, useEffect, useCallback, useMemo } from 'react';

import {
  actualizarEnvio,
  crearEnvio,
  eliminarEnvio,
  listarEnvios,
  obtenerEnvio,
} from './services/envioApi';

import './style.css';

function App() {

  const [activeView, setActiveView] = useState('inicio');

  const [envios, setEnvios] = useState([]);

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState('');

  const [error, setError] = useState('');

  const [envioDetalle, setEnvioDetalle] = useState(null);

  const [envioEliminar, setEnvioEliminar] = useState(null);

  const [formModal, setFormModal] = useState({
    open: false,
    mode: 'create',
    data: null
  });

  // FORMULARIO

  const [cliente, setCliente] = useState('');
  const [telefono, setTelefono] = useState('');
  const [ciudadSalida, setCiudadSalida] = useState('');
  const [ciudadLlegada, setCiudadLlegada] = useState('');
  const [fecha, setFecha] = useState('');
  const [peso, setPeso] = useState('');
  const [conductor, setConductor] = useState('');
  const [placa, setPlaca] = useState('');
  const [carro, setCarro] = useState('');
  const [recibe, setRecibe] = useState('');

  // LISTAR ENVIOS

  const cargarEnvios = useCallback(async () => {

    try {

      setLoading(true);

      setError('');

      const data = await listarEnvios();

      setEnvios(data);

    } catch (err) {

      setError(
        err.message || 'No fue posible consultar los envíos.'
      );

    } finally {

      setLoading(false);
    }

  }, []);

  useEffect(() => {

    cargarEnvios();

  }, [cargarEnvios]);

  // PROMEDIO VALOR

  const promedioValor = useMemo(() => {

    if (envios.length === 0) return 0;

    const suma = envios.reduce(
      (acc, e) => acc + Number(e.valor || 0),
      0
    );

    return Number(
      (suma / envios.length).toFixed(2)
    );

  }, [envios]);

  // CREAR ENVIO

  const guardarEnvio = async (e) => {

    e.preventDefault();

    try {

      const valor = (peso / 5) * 15000;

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
      };

      await crearEnvio(nuevoEnvio);

      setMessage('Envío registrado correctamente');

      cargarEnvios();

      setCliente('');
      setTelefono('');
      setCiudadSalida('');
      setCiudadLlegada('');
      setFecha('');
      setPeso('');
      setConductor('');
      setPlaca('');
      setCarro('');
      setRecibe('');

    } catch (err) {

      setError(
        err.message || 'No fue posible guardar el envío.'
      );
    }
  };

  // DETALLE

  const abrirModalDetalle = async (id) => {

    try {

      const envio = await obtenerEnvio(id);

      setEnvioDetalle(envio);

      setError('');

    } catch (err) {

      setError(
        err.message || 'No fue posible obtener el detalle.'
      );
    }
  };

  // ELIMINAR

  const abrirModalEliminar = (id) => {

    const encontrado = envios.find(
      (e) => e.id === id
    );

    if (encontrado) {

      setEnvioEliminar(encontrado);
    }
  };

  const confirmarEliminar = async () => {

    try {

      await eliminarEnvio(envioEliminar.id);

      setMessage('Envío eliminado correctamente');

      setEnvioEliminar(null);

      cargarEnvios();

    } catch (err) {

      setError(
        err.message || 'No fue posible eliminar.'
      );
    }
  };

  return (

    <div className="container">

      <header className="topbar">

        <h1>TRANSPORTESEGURA</h1>

        <p>
          Sistema de gestión de envíos conectado con Spring Boot
        </p>

      </header>

      <nav className="menu">

        <button
          type="button"
          className={
            activeView === 'inicio'
              ? 'btn-primary'
              : 'btn-ghost'
          }
          onClick={() => setActiveView('inicio')}
        >
          Inicio
        </button>

        <button
          type="button"
          className={
            activeView === 'envios'
              ? 'btn-primary'
              : 'btn-ghost'
          }
          onClick={() => setActiveView('envios')}
        >
          Envíos
        </button>

      </nav>

      {

        message && (
          <div className="message">
            {message}
          </div>
        )
      }

      {

        error && (
          <div className="error">
            {error}
          </div>
        )
      }

      {

        activeView === 'inicio' && (

          <section className="inicio">

            <h2>Registrar Envío</h2>

            <form
              onSubmit={guardarEnvio}
              className="formulario"
            >

              <input
                type="text"
                placeholder="Cliente"
                value={cliente}
                onChange={(e) =>
                  setCliente(e.target.value)
                }
                required
              />

              <input
                type="text"
                placeholder="Teléfono"
                value={telefono}
                onChange={(e) =>
                  setTelefono(e.target.value)
                }
                required
              />

              <input
                type="text"
                placeholder="Ciudad de salida"
                value={ciudadSalida}
                onChange={(e) =>
                  setCiudadSalida(e.target.value)
                }
                required
              />

              <input
                type="text"
                placeholder="Ciudad de llegada"
                value={ciudadLlegada}
                onChange={(e) =>
                  setCiudadLlegada(e.target.value)
                }
                required
              />

              <input
                type="date"
                value={fecha}
                onChange={(e) =>
                  setFecha(e.target.value)
                }
                required
              />

              <input
                type="number"
                placeholder="Peso"
                value={peso}
                onChange={(e) =>
                  setPeso(e.target.value)
                }
                required
              />

              <input
                type="text"
                placeholder="Conductor"
                value={conductor}
                onChange={(e) =>
                  setConductor(e.target.value)
                }
                required
              />

              <input
                type="text"
                placeholder="Placa"
                value={placa}
                onChange={(e) =>
                  setPlaca(e.target.value)
                }
                required
              />

              <input
                type="text"
                placeholder="Vehículo"
                value={carro}
                onChange={(e) =>
                  setCarro(e.target.value)
                }
                required
              />

              <input
                type="text"
                placeholder="Persona que recibe"
                value={recibe}
                onChange={(e) =>
                  setRecibe(e.target.value)
                }
                required
              />

              <button type="submit">
                Registrar Envío
              </button>

            </form>

          </section>
        )
      }

      {

        activeView === 'envios' && (

          <section>

            <h2>Lista de Envíos</h2>

            <p>
              Promedio del valor:
              ${promedioValor}
            </p>

            {

              loading
                ? (
                  <p>Cargando...</p>
                )

                : (

                  <table>

                    <thead>

                      <tr>

                        <th>Cliente</th>
                        <th>Salida</th>
                        <th>Llegada</th>
                        <th>Peso</th>
                        <th>Valor</th>
                        <th>Conductor</th>
                        <th>Acciones</th>

                      </tr>

                    </thead>

                    <tbody>

                      {

                        envios.map((envio) => (

                          <tr key={envio.id}>

                            <td>{envio.cliente}</td>

                            <td>{envio.ciudadSalida}</td>

                            <td>{envio.ciudadLlegada}</td>

                            <td>{envio.peso} kg</td>

                            <td>${envio.valor}</td>

                            <td>{envio.conductor}</td>

                            <td>

                              <button
                                onClick={() =>
                                  abrirModalDetalle(envio.id)
                                }
                              >
                                Ver
                              </button>

                              <button
                                onClick={() =>
                                  abrirModalEliminar(envio.id)
                                }
                              >
                                Eliminar
                              </button>

                            </td>

                          </tr>

                        ))
                      }

                    </tbody>

                  </table>
                )
            }

          </section>
        )
      }

      {

        envioDetalle && (

          <div className="modal">

            <div className="modal-content">

              <h2>Detalle del Envío</h2>

              <p>
                Cliente:
                {envioDetalle.cliente}
              </p>

              <p>
                Teléfono:
                {envioDetalle.telefono}
              </p>

              <p>
                Ciudad salida:
                {envioDetalle.ciudadSalida}
              </p>

              <p>
                Ciudad llegada:
                {envioDetalle.ciudadLlegada}
              </p>

              <p>
                Fecha:
                {envioDetalle.fecha}
              </p>

              <p>
                Peso:
                {envioDetalle.peso} kg
              </p>

              <p>
                Valor:
                ${envioDetalle.valor}
              </p>

              <p>
                Conductor:
                {envioDetalle.conductor}
              </p>

              <p>
                Vehículo:
                {envioDetalle.carro}
              </p>

              <p>
                Placa:
                {envioDetalle.placa}
              </p>

              <p>
                Recibe:
                {envioDetalle.recibe}
              </p>

              <button
                onClick={() =>
                  setEnvioDetalle(null)
                }
              >
                Cerrar
              </button>

            </div>

          </div>
        )
      }

      {

        envioEliminar && (

          <div className="modal">

            <div className="modal-content">

              <h2>
                ¿Eliminar envío?
              </h2>

              <p>
                Cliente:
                {envioEliminar.cliente}
              </p>

              <button
                onClick={confirmarEliminar}
              >
                Sí, eliminar
              </button>

              <button
                onClick={() =>
                  setEnvioEliminar(null)
                }
              >
                Cancelar
              </button>

            </div>

          </div>
        )
      }

    </div>
  );
}

export default App;