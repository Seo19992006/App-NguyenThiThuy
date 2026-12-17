import React, { useState, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, StyleSheet } from 'react-native';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import FoodList from './FoodList';
import { ScreenCanvas, DecorCard, Rings, Stripes, SoftOrb, Diamonds, DotGrid, Sparkles } from '../components/Pattern';
import { colors, radius } from '../theme';

const Drawer = createDrawerNavigator();
const TOKEN_KEY = '@jwt_token';

function DrawerDecor(props) {
  return (
    <View style={{ flex: 1, backgroundColor: colors.ink }}>
      <View style={styles.drawerHero}>
        <SoftOrb size={140} color="rgba(224,165,38,0.2)" style={{ top: -50, left: -40 }} />
        <Rings color="rgba(224,165,38,0.35)" count={3} step={28} style={{ top: 20, right: 10 }} />
        <DotGrid style={{ left: 16, bottom: 16 }} rows={3} cols={6} />
        <Stripes style={{ right: 18, top: 28 }} height={70} />
        <Sparkles style={{ right: 56, bottom: 18 }} color="rgba(224,165,38,0.65)" size={12} />
        <Text style={styles.drawerEyebrow}>LHU · Lab 6</Text>
        <Text style={styles.drawerTitle}>Menu</Text>
        <Text style={styles.drawerSub}>Flexbox · Drawer · AsyncStorage</Text>
      </View>
      <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 8 }}>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>
      <Diamonds style={{ left: 20, bottom: 24 }} count={5} />
    </View>
  );
}

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem(TOKEN_KEY).then((t) => t && navigation.navigate('Home')).catch(() => {});
    }, [navigation])
  );

  const handleLogin = () => {
    setIsLoggingIn(true);
    setTimeout(async () => {
      if (email.trim() === 'user@example.com' && password === 'password') {
        try {
          await AsyncStorage.setItem(TOKEN_KEY, 'your_jwt_token_here');
          Alert.alert('Login Successful', 'You have successfully logged in!');
          navigation.navigate('Home');
        } catch (e) {
          console.error('Failed to save token:', e);
        }
      } else {
        Alert.alert('Login Failed', 'Invalid email or password.');
      }
      setIsLoggingIn(false);
    }, 1500);
  };

  return (
    <ScreenCanvas>
      <View style={styles.container}>
        <DecorCard style={styles.card}>
          <Rings color="rgba(224,165,38,0.3)" count={3} step={30} style={{ top: 16, right: 16 }} />
          <Stripes style={{ right: 16, top: 8 }} height={64} />
          <Text style={styles.title}>Login</Text>
          <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
          <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
          {isLoggingIn ? (
            <ActivityIndicator size="large" color={colors.ink} />
          ) : (
            <TouchableOpacity style={styles.button} onPress={handleLogin}>
              <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
          )}
          <Text style={styles.hint}>Tài khoản thử: user@example.com / password</Text>
        </DecorCard>
      </View>
    </ScreenCanvas>
  );
};

const logout = async (navigation) => {
  try {
    await AsyncStorage.removeItem(TOKEN_KEY);
    Alert.alert('Logout Successful', 'You have logged out!');
    navigation.navigate('Login');
  } catch (e) {
    console.error('Failed to remove token:', e);
  }
};

const HomeScreen = ({ navigation }) => {
  const [token, setToken] = useState(null);
  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem(TOKEN_KEY).then(setToken).catch(() => setToken(null));
    }, [])
  );
  return (
    <ScreenCanvas>
      <View style={styles.container}>
        <DecorCard style={styles.card}>
          <Rings color="rgba(224,165,38,0.28)" count={3} step={32} style={{ top: 18, right: 20 }} />
          <Diamonds style={{ left: 20, top: 16 }} count={4} />
          <Text style={styles.title}>Home Screen</Text>
          {token ? (
            <>
              <Text style={styles.tokenText}>JWT Token: {token}</Text>
              <TouchableOpacity style={styles.logoutButton} onPress={() => logout(navigation)}>
                <Text style={styles.buttonText}>Logout</Text>
              </TouchableOpacity>
            </>
          ) : (
            <Text style={styles.tokenText}>No token found. Please log in.</Text>
          )}
        </DecorCard>
      </View>
    </ScreenCanvas>
  );
};

const FavoritesScreen = () => <FoodList />;

const HISTORY = [
  { place: 'Khách sạn Sài Gòn', date: '12/11/2026', nights: '2 đêm' },
  { place: 'Resort Đà Lạt', date: '05/10/2026', nights: '3 đêm' },
  { place: 'Homestay Vũng Tàu', date: '20/09/2026', nights: '1 đêm' },
];

const HistoryScreen = () => (
  <ScreenCanvas>
    <View style={[styles.container, { justifyContent: 'flex-start', paddingTop: 20 }]}>
      {HISTORY.map((h) => (
        <DecorCard key={h.place} style={styles.historyItem}>
          <View style={styles.historyIcon}>
            <Ionicons name="bed-outline" size={22} color={colors.ink} />
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.historyName}>{h.place}</Text>
            <Text style={styles.historySub}>{h.date} · {h.nights}</Text>
          </View>
        </DecorCard>
      ))}
    </View>
  </ScreenCanvas>
);

const LogoutScreen = ({ navigation }) => (
  <ScreenCanvas>
    <View style={styles.container}>
      <DecorCard style={styles.card}>
        <Stripes style={{ right: 16, top: 10 }} height={60} />
        <Text style={styles.title}>Logout</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={() => logout(navigation)}>
          <Text style={styles.buttonText}>Confirm Logout</Text>
        </TouchableOpacity>
      </DecorCard>
    </View>
  </ScreenCanvas>
);

const screenOptions = (iconName) => ({
  drawerIcon: ({ color }) => <Ionicons name={iconName} size={22} color={color} />,
});

const AppNavigator = () => (
  <Drawer.Navigator
    initialRouteName="Login"
    drawerContent={(props) => <DrawerDecor {...props} />}
    screenOptions={{
      drawerStyle: { backgroundColor: colors.ink },
      drawerActiveTintColor: colors.gold,
      drawerActiveBackgroundColor: 'rgba(224,165,38,0.15)',
      drawerInactiveTintColor: '#ffffff',
      headerStyle: { backgroundColor: colors.ink },
      headerTintColor: '#ffffff',
      headerTitleStyle: { fontWeight: '700' },
    }}
  >
    <Drawer.Screen name="Login" component={LoginScreen} options={screenOptions('log-in-outline')} />
    <Drawer.Screen name="Home" component={HomeScreen} options={screenOptions('home-outline')} />
    <Drawer.Screen name="Favorites" component={FavoritesScreen} options={screenOptions('heart-outline')} />
    <Drawer.Screen name="History" component={HistoryScreen} options={screenOptions('time-outline')} />
    <Drawer.Screen name="Logout" component={LogoutScreen} options={screenOptions('exit-outline')} />
  </Drawer.Navigator>
);

const styles = StyleSheet.create({
  drawerHero: {
    paddingTop: 48, paddingHorizontal: 20, paddingBottom: 22, overflow: 'hidden',
    borderBottomWidth: 1, borderBottomColor: 'rgba(224,165,38,0.25)',
  },
  drawerEyebrow: { color: colors.gold, fontWeight: '800', fontSize: 11, letterSpacing: 1.4 },
  drawerTitle: { color: '#fff', fontSize: 28, fontWeight: '800', marginTop: 6 },
  drawerSub: { color: 'rgba(255,255,255,0.65)', marginTop: 4, fontSize: 13 },
  container: { flex: 1, justifyContent: 'center', alignItems: 'stretch', padding: 16, backgroundColor: 'transparent' },
  card: { width: '100%', marginHorizontal: 0, paddingVertical: 22, paddingRight: 16 },
  title: { fontSize: 24, fontWeight: '800', color: colors.ink, marginBottom: 20, textAlign: 'center', marginTop: 8 },
  input: {
    borderWidth: 1, borderColor: colors.line, borderRadius: radius.sm, padding: 12, marginBottom: 14,
    backgroundColor: colors.bg, marginLeft: 8,
  },
  button: { backgroundColor: colors.ink, padding: 14, borderRadius: radius.md, alignItems: 'center', marginLeft: 8 },
  buttonText: { color: '#fff', fontWeight: '800', fontSize: 16 },
  hint: { marginTop: 14, color: colors.muted, fontSize: 12, textAlign: 'center' },
  tokenText: { color: colors.muted, marginBottom: 6, textAlign: 'center' },
  logoutButton: {
    marginTop: 12, backgroundColor: '#FF6B6B', paddingVertical: 12, paddingHorizontal: 28,
    borderRadius: radius.md, alignSelf: 'center',
  },
  historyItem: {
    flexDirection: 'row', alignItems: 'center', width: '100%',
    marginHorizontal: 0, marginTop: 0, marginBottom: 10, paddingVertical: 12, paddingRight: 14,
  },
  historyIcon: {
    width: 40, height: 40, borderRadius: 12, backgroundColor: colors.goldSoft,
    alignItems: 'center', justifyContent: 'center', marginLeft: 8,
  },
  historyName: { fontSize: 16, fontWeight: '700', color: colors.ink },
  historySub: { fontSize: 13, color: colors.muted, marginTop: 2 },
});

export default AppNavigator;
