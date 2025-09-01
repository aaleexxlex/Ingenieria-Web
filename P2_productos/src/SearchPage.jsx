import React, { useState, useEffect } from 'react';
import { Card, Form } from 'react-bootstrap';
import { useSearchParams, useNavigate } from 'react-router-dom'; // Importamos las dependencias necesarias
import Location from './Location'; // Asegúrate de tener el componente Location


function SearchPage({ theproducts }) {
    // Estado para controlar el valor del input de búsqueda
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    // Estado para los productos filtrados
    const [filteredProducts, setFilteredProducts] = useState(theproducts);

    // Obtener y actualizar los parámetros de la URL
    const [searchParams, setSearchParams] = useSearchParams();

    // Estado para la categoría seleccionada que ahora viene del parámetro de la URL
    const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || "All");

    // Función para filtrar los productos por título y categoría
    const filterProducts = () => {
        const results = theproducts.filter(product => {
            const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
            const matchesTitle = product.title && product.title.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCategory && matchesTitle;
        });
        setFilteredProducts(results);
    };

    // useEffect que se ejecuta cada vez que cambian searchTerm o selectedCategory
    useEffect(() => {
        filterProducts();
    }, [searchTerm, selectedCategory]);

    // Actualizamos la URL cuando cambia la categoría seleccionada
    useEffect(() => {
        if (selectedCategory === "All") {
            setSearchParams({}); // Si seleccionamos "All", quitamos el parámetro de la URL
        } else {
            setSearchParams({ category: selectedCategory }); // Si seleccionamos otra categoría, la ponemos en la URL
        }
    }, [selectedCategory, setSearchParams]);

    // Obtener las categorías únicas de los productos usando reduce
    const categories = theproducts.reduce((acc, product) => {
        if (!acc.includes(product.category)) {
            acc.push(product.category);
        }
        return acc;
    }, ["All"]);

    const handleViewProduct = (productId) => {
        // Redirigimos a la página del producto con el ID correspondiente
        navigate(`/products/${productId}`);
      };

    return (
        <div>
            <Location />
            <h2 id="catálogo">Catálogo</h2>
            <div id="catalogo">

            {/* Selector de categorías */}
            <Form.Select
                id="selector"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)} // Actualizamos la categoría seleccionada y la URL
            >
                {categories.map((category, index) => (
                    <option key={index} value={category}>
                        {category}
                    </option>
                ))}
            </Form.Select>

            {/* Input para filtrar productos */}
            <input
                type="text"
                id="filtro"
                placeholder="Filtrar catálogo"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)} // Actualizamos el valor del input de búsqueda
            />

            {/* El botón "Buscar" */}
            <button id="buscador" onClick={filterProducts}>Buscar</button>
            </div>
            {/* Mostramos los productos filtrados */}
            <div id="productosresultados">
                {filteredProducts.map((product, index) => (
                    <Card key={index} className="unproducto" style={{ margin: '10px' }}>
                        <Card.Img variant="top" src={product.thumbnail} alt={product.title} />
                        <Card.Body>
                            <Card.Title>{product.title}</Card.Title>
                            <Card.Text>Price: ${product.price}</Card.Text>
                            <button id="boton" onClick={() => handleViewProduct(product.id)}>VER</button>
                        </Card.Body>
                    </Card>
                ))}
            </div>
        </div>
    );
}

export default SearchPage;
