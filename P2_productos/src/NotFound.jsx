import {Link} from "react-router-dom";

export default function NotFound(props){
  return <div>
    <img className="logo" src={process.env.PUBLIC_URL + "/404.jpg"} alt="logo" />
    <br/>
    <div id="info">Ruta no encontrada</div>  
    <Link to="/"><button className="show" id="volver">VOLVER</button></Link>  
    </div>
}