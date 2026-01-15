import React from 'react';
import { Image } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Homescreen from './screens/Homescreen';
import Expenses from './screens/Expenses';
import Dashboard from './screens/Dashboard';


const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ focused, size }) => {
            let iconUrl;

            if (route.name === 'Home') {
              iconUrl = 'https://cdn-icons-png.flaticon.com/512/1946/1946436.png';
            } else if (route.name === 'Expenses') {
              iconUrl = 'https://cdn-icons-png.flaticon.com/512/337/337946.png';
            } else if (route.name === 'Dashboard') {
              iconUrl = 'https://cdn-icons-png.flaticon.com/512/1828/1828884.png';
            }

            return (
              <Image
                source={{ uri: iconUrl }}
                style={{
                  width: size,
                  height: size,
                  tintColor: focused ? '#007aff' : '#8e8e93',
                }}
              />
            );
          },
          tabBarActiveTintColor: '#007aff',
          tabBarInactiveTintColor: '#8e8e93',
        })}
      >
        <Tab.Screen name="Home" component={Homescreen} />
        <Tab.Screen name="Expenses" component={Expenses} />
        <Tab.Screen name="Dashboard" component={Dashboard} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
