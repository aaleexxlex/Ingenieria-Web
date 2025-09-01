import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import Header from './Header';  // Importa el Header
import SearchPage from './SearchPage';  // Importa el componente de búsqueda
import CONFIG from './config/config';  // Importa la configuración
import { mockdata } from './constants/products';

const HomeScreen = () => {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  const downloadProducts = async () => {
    if (CONFIG.use_server) {
      let downloadedProducts;
      try {
        const res = await fetch(CONFIG.server_url);
        downloadedProducts = await res.json();
        setProducts(downloadedProducts.products);
      } catch (e) {
        console.error('Error al hacer fetch de los datos del servidor:', e);
        alert('No se ha podido recuperar la información.');
        setError('Error al obtener los productos.');
        setProducts(mockdata.products);
      }
    } else {
      setProducts(mockdata.products);
    }
  };

  useEffect(() => {
    async function fetchData() {
      await downloadProducts();
      setTimeout(() => {
        setLoading(false);
      }, 500); // Simula el tiempo de carga
    }
    fetchData();
  }, []);

  return (
    <View style={styles.root}>
      <Header />
      {loading ? (
        // Spinner GIF para mostrar mientras carga
        <Image source={require('../assets/spinner.gif')} testID="loading" />
      ) : error ? (
        <Text>Error: {error}</Text>
      ) : (
        <SearchPage theproducts={products} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeScreen;
