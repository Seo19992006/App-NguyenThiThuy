import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider as PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import ProfileScreen from './src/lab1/ProfileScreen';
import Lab2Screen from './src/lab2/Lab2Screen';
import Lab3Screen from './src/lab3/Lab3Screen';
import { colors } from './src/theme';

const Tab = createBottomTabNavigator();

const TABS = [
  { name: 'Lab 1', title: 'Lab 1 · Hồ sơ', icon: 'person-circle', component: ProfileScreen },
  { name: 'Lab 2', title: 'Lab 2 · Mảng & sự kiện', icon: 'stats-chart', component: Lab2Screen },
  { name: 'Lab 3', title: 'Lab 3 · Thành phần giao diện', icon: 'apps', component: Lab3Screen },
];

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: colors.ink },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            tabBarActiveTintColor: colors.ink,
            tabBarInactiveTintColor: colors.muted,
            tabBarLabelStyle: { fontWeight: '600', fontSize: 12 },
          }}
        >
          {TABS.map((t) => (
            <Tab.Screen
              key={t.name}
              name={t.name}
              component={t.component}
              options={{
                title: t.title,
                tabBarLabel: t.name,
                tabBarIcon: ({ color, size }) => (
                  <Ionicons name={t.icon} size={size} color={color} />
                ),
              }}
            />
          ))}
        </Tab.Navigator>
      </NavigationContainer>
      <StatusBar style="light" />
    </PaperProvider>
  );
}
