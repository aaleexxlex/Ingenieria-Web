import { useState } from 'react';
import './App.css';
import Header from './Header';
import CONFIG from './config/config';
import Resultados from './Resultados';
import { mock1 } from './constants/mock';

function App() {
  const [latitud, setLatitud] = useState(CONFIG.default_lat);
  const [longitud, setLongitud] = useState(CONFIG.default_lon);
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState(null);

  const Buscar = async () => {
    if (CONFIG.use_server) {
      try {
        const url = `${CONFIG.server_url}/forecast.json?key=${CONFIG.api_key}&q=${latitud},${longitud}&days=${CONFIG.num_items_query}&aqi=no&alerts=no`;
        const response = await fetch(url);

        if (response.status === 200) {
          const data = await response.json();
          setDatos(data);
          setError(null);
        } else {
          const errorData = await response.json();
          throw new Error(`Error ${errorData.error.code}: ${errorData.error.message}`);
        }
      } catch (err) {
        setError(err.message);
        setDatos(null);
      }
    } else {
      setDatos(mock1);
      setError(null);
    }
  };

  return (
    <div>
      <Header />
      <div className="buscador-container">
        <h2 id="titulo">El tiempo</h2>
        <div>
          <label htmlFor="latitud">Latitud: </label>
          <input
            id="latitud"
            type="number"
            placeholder="Latitud"
            value={latitud}
            onChange={(e) => setLatitud(parseFloat(e.target.value))}
          />
        </div>
        <div>
          <label htmlFor="longitud">Longitud: </label>
          <input
            id="longitud"
            type="number"
            placeholder="Longitud"
            value={longitud}
            onChange={(e) => setLongitud(parseFloat(e.target.value))}
          />
        </div>
        <div className="botones">
          <button id="buscar" onClick={Buscar}>Buscar</button>
        </div>
      </div>
      {error && <div id="error">Error: {error}</div>}
      {datos && <Resultados numitems={CONFIG.num_items_show} datos={datos} />}
    </div>
  );
}

export default App;
