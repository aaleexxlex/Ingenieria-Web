import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Location from './Location'; // Asegúrate de tener el componente Location

function ProductPage({ theproducts }) {
    const { productId } = useParams(); // Obtenemos el parámetro productId de la URL
    const navigate = useNavigate(); // Hook para redireccionar a la página principal

    // Convertimos el productId a un número y obtenemos el producto por su índice
    const product = theproducts[Number(productId)-1];
    //let product = theproducts.arrayproducts.find(({id})=>{ return id===Number(productId)});
    

    if (!product) {
        return <p>Producto no encontrado</p>; // Mensaje de error si el producto no existe
    }

    return (
        <div>
            <Location />
            {/* Mostramos el título del producto */}
            <h2 id="titulo">{product.title}</h2>

            {/* Mostrar detalles adicionales del producto, si se desea */}
            <p>Descripción: {product.description}</p>
            <p>Precio: {product.price} $</p>
            <p>Rating: {product.rating}</p>
            <p>Stock: {product.stock}</p>
            <img src={product.thumbnail} alt={product.title} />
            
            
            {/* Botón para volver a la página principal */}
            <button id="volver" onClick={() => navigate('/')}>Volver</button>

        </div>
    );
}

export default ProductPage;
