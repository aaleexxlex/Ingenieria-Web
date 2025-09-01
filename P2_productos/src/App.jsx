import { useState, useEffect } from 'react';
import Header from './Header';
import SearchPage from './SearchPage';
import './App.css';
import { mockdata } from './constants/products';
import ProductPage from './ProductPage';
import { Routes, Route } from 'react-router-dom';
import NotFound from './NotFound';
import CONFIG from './config/config'; // Importamos la configuración

function App() {
  const [loading, setLoading] = useState(true); // Estado de carga
  const [products, setProducts] = useState([]); // Estado de productos, inicialmente vacío
  const [error, setError] = useState(null); // Estado de error

  // Función para descargar productos
  const downloadProducts = async () => {
    if (CONFIG.use_server) {
      let downloadedProducts;
      try {
        const res = await fetch(CONFIG.server_url);
        downloadedProducts = await res.json();
        // Actualizamos los productos obtenidos, fallback a mockdata si no hay productos
        setProducts(downloadedProducts.products);
      } catch (e) {
        console.error('Error al hacer fetch de los datos del servidor:', e);
        alert('No se ha podido recuperar la información.');
        setError('Error al obtener los productos.');
        setProducts(mockdata.products); // Fallback a mockdata en caso de error
      }
    } else {
      // Si no se usa el servidor, usamos mockdata directamente
      setProducts(mockdata.products);
    }
  };

  // useEffect para descargar productos al montar el componente
  useEffect(() => {
    async function fetchData() {
      // Llamamos a la función de descarga
      await downloadProducts();

      // Desactivamos el estado de carga tras 500 ms
      setTimeout(() => {
        setLoading(false);
      }, 500);
    }

    fetchData();
  }, []); // Este efecto solo corre una vez al montar el componente


  return (
    <div className="root">
      <Header />
      {loading ? (
        <img src="/spinner.gif" className="spinner" id="loading" alt="spinner" />
      ) : error ? (
        <p>Error: {error}</p> // Si hay un error, lo mostramos
      ) : (
        <Routes>
          <Route path="/" element={<SearchPage theproducts={products} />} />
          <Route path="/products/:productId" element={<ProductPage theproducts={products} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      )}
    </div>
  );
}

export default App;
