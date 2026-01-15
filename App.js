import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { UserProvider, useUser } from './src/context/UserContext';
import { NutritionProvider } from './src/context/NutritionContext';

// Screens
import OnboardingScreen from './src/screens/OnboardingScreen';
import HomeScreen from './src/screens/HomeScreen';
import CameraScreen from './src/screens/CameraScreen';
import FoodConfirmScreen from './src/screens/FoodConfirmScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// 主标签导航器
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#4CAF50',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          paddingBottom: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: '首页',
          tabBarIcon: ({ color, size }) => (
            <TabIcon emoji="🏠" color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: '我的',
          tabBarIcon: ({ color, size }) => (
            <TabIcon emoji="👤" color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// 简单的 Emoji 图标组件
function TabIcon({ emoji, color }) {
  return (
    <span style={{ fontSize: 24, filter: color === '#4CAF50' ? 'none' : 'grayscale(1)' }}>
      {emoji}
    </span>
  );
}

// 应用导航器
function AppNavigator() {
  const { userProfile, isLoading } = useUser();

  if (isLoading) {
    return null; // 或者显示加载屏幕
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!userProfile ? (
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      ) : (
        <>
          <Stack.Screen name="Main" component={MainTabs} />
          <Stack.Screen
            name="Camera"
            component={CameraScreen}
            options={{ presentation: 'modal' }}
          />
          <Stack.Screen
            name="FoodConfirm"
            component={FoodConfirmScreen}
            options={{ presentation: 'modal' }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <UserProvider>
      <NutritionProvider>
        <NavigationContainer>
          <StatusBar style="auto" />
          <AppNavigator />
        </NavigationContainer>
      </NutritionProvider>
    </UserProvider>
  );
}
