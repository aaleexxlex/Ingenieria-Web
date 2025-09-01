import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './components/HomeScreen';  // Importa HomeScreen
import SearchPage from './components/SearchPage';
import ProductPage from './components/ProductPage';  // Importa ProductPage
import NotFound from './components/NotFound';  // Importa NotFound

const Stack = createNativeStackNavigator();

const App = () => {
  return (

    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="SearchPage" component={SearchPage} />
        <Stack.Screen name="ProductPage" component={ProductPage} />
        <Stack.Screen name="NotFound" component={NotFound} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;