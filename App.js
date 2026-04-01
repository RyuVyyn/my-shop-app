import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider } from 'react-redux';
import { store } from './src/store';
import ProductListScreen from './src/screens/ProductListScreen';
import CartScreen from './src/screens/CartScreen';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Tab.Navigator
          initialRouteName="ProductList"
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: '#0d47a1',
            tabBarInactiveTintColor: '#90a4ae',
            tabBarStyle: {
              backgroundColor: '#ffffff',
              borderTopColor: '#bbdefb',
              height: 60,
              paddingBottom: 6,
            },
            tabBarIcon: ({ color, size }) => {
              let iconName;
              if (route.name === 'ProductList') {
                iconName = 'list-outline';
              } else if (route.name === 'Cart') {
                iconName = 'cart-outline';
              }
              return <Ionicons name={iconName} size={size} color={color} />;
            },
          })}
        >
          <Tab.Screen name="ProductList" component={ProductListScreen} options={{ title: 'Produk' }} />
          <Tab.Screen name="Cart" component={CartScreen} options={{ title: 'Keranjang' }} />
        </Tab.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
