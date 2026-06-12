// app/index.tsx
// Pantalla de bienvenida de Brugy

import { BrugyLogo } from '@/components/ui/BrugyLogo';
import { Colors } from '@/constants/Colors';
import { router } from 'expo-router';
import {
  Pressable,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SplashScreen() {
  const scheme = useColorScheme();
  const C = scheme === 'dark' ? Colors.dark : Colors.light;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: C.background }]}>

      {/* Contenido central */}
      <View style={styles.content}>
        <BrugyLogo size={92} />

        <Text style={[styles.appName, { color: C.text }]}>
          Brugy
        </Text>

        <Text style={[styles.soy, { color: C.text }]}>
          Soy.
        </Text>

        <Text style={[styles.tagline, { color: C.textSecondary }]}>
          Descubre quien eres.{'\n'}Construye quien quieres ser.
        </Text>
      </View>

      {/* Botones */}
      <View style={styles.buttons}>
        <Pressable
          style={({ pressed }) => [
            styles.buttonPrimary,
            { backgroundColor: C.primary, opacity: pressed ? 0.85 : 1 },
          ]}
          onPress={() => router.push('/(onboarding)/quiz-1')}
        >
          <Text style={[styles.buttonPrimaryText, { color: '#EEEDFE' }]}>
            Comenzar gratis
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.buttonSecondary,
            { borderColor: C.border, opacity: pressed ? 0.75 : 1 },
          ]}
          onPress={() => console.log('ir a login')}
        >
          <Text style={[styles.buttonSecondaryText, { color: C.textSecondary }]}>
            Ya tengo cuenta
          </Text>
        </Pressable>

        <Text style={[styles.footnote, { color: C.textMuted }]}>
          Sin tarjeta · Sin trampa
        </Text>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 28,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  appName: {
    fontSize: 34,
    fontWeight: '500',
    letterSpacing: -0.5,
    marginTop: 10,
  },
  soy: {
    fontSize: 48,
    fontWeight: '600',
    letterSpacing: -1,
    marginTop: -4,
  },
  tagline: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 24,
    marginTop: 6,
  },
  buttons: {
    width: '100%',
    paddingBottom: 20,
    gap: 12,
    alignItems: 'center',
  },
  buttonPrimary: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonPrimaryText: {
    fontSize: 16,
    fontWeight: '500',
  },
  buttonSecondary: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    backgroundColor: 'transparent',
  },
  buttonSecondaryText: {
    fontSize: 15,
  },
  footnote: {
    fontSize: 12,
    marginTop: 2,
  },
});