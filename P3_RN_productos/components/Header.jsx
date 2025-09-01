import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const Header = () => {
    return (
        <View testID="cabecera" style={styles.headerContainer}>
            <Image
                source={require('../assets/Logo.jpg')}
                testID="logo"
                style={styles.logo}
            />
            <Text testID="mensaje" style={styles.welcomeText}>
                Bienvenido a la página de Alejandro Garcia Ramirez
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 15,
        backgroundColor: '#4A90E2',  // Fondo azul
        borderBottomWidth: 2,
        borderBottomColor: '#ddd',
    },
    logo: {
        width: 50,
        height: 50,
        borderRadius: 25,  // Para darle bordes redondeados
    },
    welcomeText: {
        fontSize: 18,
        color: '#fff',  // Texto blanco
        fontWeight: 'bold',
        flexShrink: 1,  // Permite que el texto se ajuste al tamaño de pantalla
        paddingLeft: 10,
    },
});

export default Header;
