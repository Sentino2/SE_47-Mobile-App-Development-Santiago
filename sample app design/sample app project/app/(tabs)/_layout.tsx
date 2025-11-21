import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { Heart, Car, TrendingUp, Settings } from 'lucide-react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#2a2a2a',
          borderTopWidth: 0,
          height: 80,
          paddingBottom: 20,
          paddingTop: 10,
        },
        tabBarActiveTintColor: '#F4B942',
        tabBarInactiveTintColor: '#666',
        tabBarShowLabel: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, size }) => (
            <View style={{
              backgroundColor: color === '#F4B942' ? '#F4B942' : 'transparent',
              borderRadius: 25,
              padding: 10,
            }}>
              <Heart 
                color={color === '#F4B942' ? '#000' : color} 
                size={size} 
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ color, size }) => (
            <View style={{
              backgroundColor: color === '#F4B942' ? '#F4B942' : 'transparent',
              borderRadius: 25,
              padding: 10,
            }}>
              <Car 
                color={color === '#F4B942' ? '#000' : color} 
                size={size} 
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="statistics"
        options={{
          tabBarIcon: ({ color, size }) => (
            <View style={{
              backgroundColor: color === '#F4B942' ? '#F4B942' : 'transparent',
              borderRadius: 25,
              padding: 10,
            }}>
              <TrendingUp 
                color={color === '#F4B942' ? '#000' : color} 
                size={size} 
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          tabBarIcon: ({ color, size }) => (
            <View style={{
              backgroundColor: color === '#F4B942' ? '#F4B942' : 'transparent',
              borderRadius: 25,
              padding: 10,
            }}>
              <Settings 
                color={color === '#F4B942' ? '#000' : color} 
                size={size} 
              />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}