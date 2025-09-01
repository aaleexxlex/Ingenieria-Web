import React from 'react';
import './Resultados.css';  // Importa el archivo CSS

function Resultados({ numitems, datos }) {
    if (!datos) {
        return <p>No hay datos disponibles.</p>;
    }

    const forecastDays = datos.forecast.forecastday.slice(0, numitems);

    return (
        <div id="resultados">
            <div id="tiempo">
                <div>
                    <p>Ciudad: {datos.location.name}</p>
                    <p>País: {datos.location.country}</p>
                    <p>Timezone: {datos.location.tz_id}</p>
                    <p><b>El tiempo en los próximos días será: </b></p>
                </div>
            </div>
            <div className="container">
                {forecastDays.map((day, index) => (
                    <div key={index} className="card">
                        <p>{new Date(day.date).toLocaleDateString()}</p>
                        <img className="tiempoimg" src={day.day.condition.icon} alt={day.day.condition.text} />
                        <p>Temp Máx: {day.day.maxtemp_c}ºC</p>
                        <p>Temp Mín: {day.day.mintemp_c}ºC</p>
                        <p>Humedad: {day.day.avghumidity}%</p>
                        <p>Viento: {day.day.maxwind_kph} kph</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Resultados;
