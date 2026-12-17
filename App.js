import React, { useEffect, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import ProfileScreen from './src/lab1/ProfileScreen';
import Lab2Screen from './src/lab2/Lab2Screen';
import Lab3Screen from './src/lab3/Lab3Screen';
import Lab4Screen from './src/lab4/Lab4Screen';
import Lab5Screen from './src/lab5/Lab5Screen';
import Lab6Screen from './src/lab6/AppNavigator';
import Lab7Screen from './src/lab7/Lab7Screen';
import Lab8Screen from './src/lab8/Lab8Screen';
import Lab9Screen from './src/lab9/Lab9Screen';
import Lab10Screen from './src/lab10/Lab10Screen';
import Lab11Screen from './src/lab11/Lab11Screen';
import { colors, shadow } from './src/theme';

const Tab = createBottomTabNavigator();

const TABS = [
  { name: 'Lab 1', icon: 'person-circle', component: ProfileScreen },
  { name: 'Lab 2', icon: 'stats-chart', component: Lab2Screen },
  { name: 'Lab 3', icon: 'apps', component: Lab3Screen },
  { name: 'Lab 4', icon: 'keypad', component: Lab4Screen },
  { name: 'Lab 5', icon: 'calendar', component: Lab5Screen },
  { name: 'Lab 6', icon: 'menu', component: Lab6Screen },
  { name: 'Lab 7', icon: 'server', component: Lab7Screen },
  { name: 'Lab 8', icon: 'chatbubbles', component: Lab8Screen },
  { name: 'Lab 9', icon: 'sparkles', component: Lab9Screen },
  { name: 'Lab 10', icon: 'partly-sunny', component: Lab10Screen },
  { name: 'Lab 11', icon: 'musical-notes', component: Lab11Screen },
];

const TAB_ITEM_W = 68;

function ScrollableTabBar({ state, navigation }) {
  const insets = useSafeAreaInsets();
  const bottomPad = Math.max(insets.bottom, 8);
  const scrollRef = useRef(null);

  useEffect(() => {
    const x = Math.max(0, state.index * TAB_ITEM_W - TAB_ITEM_W * 1.5);
    scrollRef.current?.scrollTo({ x, animated: true });
  }, [state.index]);

  return (
    <View style={[styles.barWrap, { paddingBottom: bottomPad }]}>
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.barContent}
      >
        {state.routes.map((route, index) => {
          const tab = TABS[index];
          const focused = state.index === index;
          const color = focused ? colors.ink : colors.muted;
          const iconName = focused ? tab.icon : `${tab.icon}-outline`;

          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={focused ? { selected: true } : {}}
              onPress={onPress}
              activeOpacity={0.75}
              style={styles.tabBtn}
            >
              <View style={[styles.iconWrap, focused && styles.iconWrapOn]}>
                <Ionicons name={iconName} size={20} color={color} />
              </View>
              <Text style={[styles.tabLabel, { color }]} numberOfLines={1}>
                {route.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }} tabBar={(props) => <ScrollableTabBar {...props} />}>
      {TABS.map((t) => (
        <Tab.Screen key={t.name} name={t.name} component={t.component} />
      ))}
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider>
        <NavigationContainer>
          <MainTabs />
        </NavigationContainer>
        <StatusBar style="light" />
      </PaperProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  barWrap: {
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(224,165,38,0.28)',
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    ...shadow,
  },
  barContent: {
    paddingHorizontal: 8,
    flexGrow: 1,
    justifyContent: 'space-around',
  },
  tabBtn: {
    width: TAB_ITEM_W,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
  },
  iconWrap: {
    width: 40,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapOn: {
    backgroundColor: colors.goldSoft,
    borderWidth: 1,
    borderColor: colors.goldBorder,
  },
  tabLabel: {
    fontWeight: '700',
    fontSize: 10.5,
    marginTop: 3,
  },
});
