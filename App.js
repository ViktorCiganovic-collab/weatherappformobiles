import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import HomeScreen from './screens/HomeScreen';
import SettingsScreen from './screens/Settings';
import SearchScreen from './screens/SearchScreen';
import FavoritesScreen from './screens/Favorites';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useFonts, PlusJakartaSans_400Regular, PlusJakartaSans_700Bold } from '@expo-google-fonts/plus-jakarta-sans';

const Tab = createBottomTabNavigator();

export default function App() {
    const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }
  
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Tab.Navigator
       screenOptions={{
    headerShown: false,
    tabBarShowLabel: false,
    sceneContainerStyle: { backgroundColor: '#030a3a' },
    tabBarActiveTintColor: '#ffffff',
    tabBarInactiveTintColor: 'rgba(255, 255, 255, 0.55)',
    tabBarStyle: {
     backgroundColor: '#020203F5',
      borderTopWidth: 0,
      borderTopColor: 'transparent',
      elevation: 0,
      shadowOpacity: 0,
      shadowColor: 'transparent',
    },
  }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home" size={size} color={color} />
            ),
          }}
        />       
        <Tab.Screen
          name="Search"
          component={SearchScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="search" size={size} color={color} />
            ),
          }}
        />
         <Tab.Screen 
        name="Favorites"
        component={FavoritesScreen}
        options={{
          tabBarIcon: ({ color, size}) => (
            <Ionicons name="heart-outline" size={22} color="#FFFFFF" />
          )
        }}
        />
         <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="settings" size={size} color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  nav: {
       borderTopWidth: 0,
    elevation: 0,
    shadowOpacity: 0,
  },
});