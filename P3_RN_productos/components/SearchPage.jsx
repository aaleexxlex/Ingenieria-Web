import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// Agrega una condición para la navegación
function SearchPage({ theproducts }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredProducts, setFilteredProducts] = useState(theproducts);

    // Asegurarse de que useNavigation solo se usa si existe
    let navigation;
    try {
        navigation = useNavigation();
    } catch (error) {
        navigation = null;
    }

    const filterProducts = () => {
        const results = theproducts.filter(product => {
            const matchesTitle = product.title && product.title.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesTitle;
        });
        setFilteredProducts(results);
    };

    const renderItem = ({ item }) => (
        <View style={styles.productCard} testID={`item_${item.id}`}>
            <Image source={{ uri: item.thumbnail }} style={styles.productImage} />
            <Text style={styles.productTitle} testID={`title_${item.id}`}>
                {item.title}
            </Text>
            <Text style={styles.productPrice}>Price: ${item.price}</Text>
            <TouchableOpacity
                onPress={() => {
                    if (navigation) {
                        navigation.navigate('ProductPage', { productId: item.id, theproducts });
                    }
                }}
                testID={`button_${item.id}`}
            >
                <Text style={styles.viewButton}>VER</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text testID="catalogo" style={styles.title}>Catálogo</Text>
            <TextInput
                style={styles.input}
                testID="filtro"
                placeholder="Filtrar catálogo"
                value={searchTerm}
                onChangeText={(text) => setSearchTerm(text)}
            />
            <Button testID="buscador" title="Buscar" onPress={filterProducts} />
            <FlatList
                data={filteredProducts}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                contentContainerStyle={styles.list}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        flex: 1,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        marginBottom: 10,
        paddingLeft: 8,
    },
    productCard: {
        padding: 10,
        marginVertical: 8,
        backgroundColor: '#f9f9f9',
        borderRadius: 5,
        elevation: 2,
    },
    productImage: {
        width: 100,
        height: 100,
        marginBottom: 10,
    },
    productTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    productPrice: {
        marginTop: 5,
    },
    viewButton: {
        color: 'blue',
        marginTop: 10,
    },
    list: {
        paddingBottom: 20,
    },
});

export default SearchPage;
