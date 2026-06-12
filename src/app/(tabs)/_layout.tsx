// app/(tabs)/_layout.tsx
// Navegacion principal con 5 tabs: el logo de Brugy va en el centro

import { BrugyLogo } from '@/components/ui/BrugyLogo';
import { Colors } from '@/constants/Colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useColorScheme, View } from 'react-native';

export default function TabsLayout() {
  const scheme = useColorScheme();
  const C = scheme === 'dark' ? Colors.dark : Colors.light;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: C.backgroundCard,
          borderTopColor: C.border,
          borderTopWidth: 0.5,
        },
        tabBarActiveTintColor: C.primary,
        tabBarInactiveTintColor: C.tabIconDefault,
        tabBarLabelStyle: { fontSize: 9, marginTop: -2 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="home-outline" size={22} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="comunidad"
        options={{
          title: 'Comunidad',
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="account-group-outline" size={22} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="ori"
        options={{
          title: '',
          tabBarIcon: () => (
            <View style={{ marginBottom: 6 }}>
              <BrugyLogo size={34} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="camino"
        options={{
          title: 'Mi Camino',
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="map-outline" size={22} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="account-outline" size={22} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}