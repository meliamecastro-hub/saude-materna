import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Platform } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import EducativoScreen from '../screens/EducativoScreen';
import CentrosScreen from '../screens/CentrosScreen';

const Stack = createNativeStackNavigator();

// Estilos otimizados para Web e Mobile
const headerStyleConfig = Platform.select({
  web: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  default: {
    backgroundColor: '#FFFFFF',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
});

const RootNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: true,
          headerStyle: headerStyleConfig,
          headerTintColor: '#1B5E20',
          headerTitleStyle: {
            fontWeight: '700',
            fontSize: 18,
          },
          headerTitleAlign: 'center',
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="Educativo"
          component={EducativoScreen}
          options={{
            title: 'Conteúdos Educativos',
            headerBackTitle: 'Voltar',
          }}
        />

        <Stack.Screen
          name="Centros"
          component={CentrosScreen}
          options={{
            title: 'Centros de Saúde',
            headerBackTitle: 'Voltar',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
