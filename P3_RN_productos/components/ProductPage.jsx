import React from 'react';
import { View, Text, Image, Button, ScrollView, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

function ProductPage() {
    const navigation = useNavigation();
    const route = useRoute();
    const { productId, theproducts } = route.params;

    // Encontramos el producto correspondiente
    const product = theproducts.find((p) => p.id === productId);

    if (!product) {
        return <Text style={styles.errorText}>Producto no encontrado</Text>;
    }

    return (
        <ScrollView style={styles.container}>
            {/* Título del producto */}
            <Text style={styles.title} testID="detalle">{product.title}</Text>

            {/* Imagen del producto */}
            <Image source={{ uri: product.thumbnail }} style={styles.image} />

            {/* Descripción del producto */}
            <View style={styles.detailContainer}>
                <Text style={styles.detailLabel}>Descripción:</Text>
                <Text style={styles.detailText}>{product.description}</Text>
            </View>

            {/* Otros detalles del producto */}
            <View style={styles.detailContainer}>
                <Text style={styles.detailLabel}>Precio:</Text>
                <Text style={styles.detailText}>${product.price}</Text>
            </View>
            <View style={styles.detailContainer}>
                <Text style={styles.detailLabel}>Rating:</Text>
                <Text style={styles.detailText}>{product.rating}</Text>
            </View>
            <View style={styles.detailContainer}>
                <Text style={styles.detailLabel}>Stock disponible:</Text>
                <Text style={styles.detailText}>{product.stock}</Text>
            </View>

            {/* Botón para volver */}
            <Button testID="volver" title="Volver" onPress={() => navigation.goBack()} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f9f9f9',
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center',
        color: '#333',
    },
    image: {
        width: 200,
        height: 200,
        alignSelf: 'center',
        marginBottom: 20,
        borderRadius: 10,
        borderColor: '#ddd',
        borderWidth: 1,
    },
    detailContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 10,
        marginBottom: 10,
        borderBottomColor: '#ddd',
        borderBottomWidth: 1,
    },
    detailLabel: {
        fontWeight: 'bold',
        fontSize: 16,
        color: '#555',
        flex: 1, // Esto asegura que el texto de la etiqueta se ajuste al espacio disponible
    },
    detailText: {
        fontSize: 16,
        color: '#777',
        flex: 2, // Esto permite que la descripción ocupe más espacio y no se corte
        flexWrap: 'wrap', // Permite que el texto de la descripción se ajuste y no se corte
    },
    errorText: {
        fontSize: 20,
        color: 'red',
        textAlign: 'center',
        marginTop: 50,
    },
});

export default ProductPage;
