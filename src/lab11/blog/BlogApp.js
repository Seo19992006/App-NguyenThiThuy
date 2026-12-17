import React, { useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { setToken } from './api';
import LoginScreen from './LoginScreen';
import PostListScreen from './PostListScreen';
import PostFormScreen from './PostFormScreen';
import { colors } from '../../theme';

const Stack = createNativeStackNavigator();

export default function BlogApp() {
  const [auth, setAuth] = useState(null); // { token, username, role }

  const logout = () => {
    setToken(null);
    setAuth(null);
  };

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.ink },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '800' },
        contentStyle: { backgroundColor: 'transparent' },
      }}
    >
      {!auth ? (
        <Stack.Screen name="Login" options={{ headerShown: false }}>
          {() => <LoginScreen onLogin={setAuth} />}
        </Stack.Screen>
      ) : (
        <>
          <Stack.Screen name="Posts">
            {(props) => <PostListScreen {...props} auth={auth} onLogout={logout} />}
          </Stack.Screen>
          <Stack.Screen name="PostForm" component={PostFormScreen} options={{ title: 'Bài viết' }} />
        </>
      )}
    </Stack.Navigator>
  );
}
