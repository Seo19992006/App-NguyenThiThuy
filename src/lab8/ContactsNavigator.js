import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ContactList from './ContactList';
import AddContact from './AddContact';
import { colors } from '../theme';

const Stack = createNativeStackNavigator();

export default function ContactsNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.ink },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '800' },
        contentStyle: { backgroundColor: 'transparent' },
      }}
    >
      <Stack.Screen name="Contacts" component={ContactList} options={{ title: 'Danh bạ (AsyncStorage)' }} />
      <Stack.Screen name="AddContact" component={AddContact} options={{ title: 'Thông tin liên hệ' }} />
    </Stack.Navigator>
  );
}
