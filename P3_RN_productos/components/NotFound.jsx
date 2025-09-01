import React from 'react';
import { View, Text, Image, Button, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native'; // Usamos useNavigation para la navegación

export default function NotFound(props) {
  const navigation = useNavigation(); // Hook para la navegación

  return (
    <View style={styles.container}>
      {/* Imagen de error 404 */}
      <Image
        style={styles.image}
        source={{ uri: `${process.env.PUBLIC_URL}/404.jpg` }} // Ruta de la imagen
        alt="logo"
      />

      <Text style={styles.info} id="info">Ruta no encontrada</Text>

      {/* Botón para volver a la página principal */}
      <Button
        id="volver"
        title="VOLVER"
        onPress={() => navigation.navigate('Home')} // Navegamos a la pantalla principal
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 20,
  },
  info: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
  },
});
