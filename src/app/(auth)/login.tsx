// app/(auth)/login.tsx
// Login para usuarios que ya tienen cuenta

import { BrugyLogo } from '@/components/ui/BrugyLogo';
import { InputField } from '@/components/ui/InputField';
import { Colors } from '@/constants/Colors';
import { useAuth } from '@/context/AuthContext';
import { router } from 'expo-router';
import { useState } from 'react';
import {
    ActivityIndicator,
    KeyboardAvoidingView, Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    useColorScheme,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const scheme = useColorScheme();
  const C = scheme === 'dark' ? Colors.dark : Colors.light;
  const { signIn } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin() {
    if (!email.trim() || !password.trim()) {
      setError('Ingresa tu correo y contrasena.');
      return;
    }

    setLoading(true);
    setError(null);

    const { error: signInError } = await signIn(email.trim(), password);

    if (signInError) {
      setError('Correo o contrasena incorrectos. Intenta de nuevo.');
      setLoading(false);
      return;
    }

    setLoading(false);
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: C.background }]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <BrugyLogo size={56} />
            <Text style={[styles.title, { color: C.text }]}>
              Bienvenido de nuevo
            </Text>
            <Text style={[styles.subtitle, { color: C.textSecondary }]}>
              Ori te extrano. Sigue donde lo dejaste.
            </Text>
          </View>

          <View style={styles.form}>
            <InputField
              label="CORREO ELECTRONICO"
              placeholder="tu@correo.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              returnKeyType="next"
            />
            <InputField
              label="CONTRASENA"
              placeholder="Tu contrasena"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              returnKeyType="done"
              onSubmitEditing={handleLogin}
              error={error}
            />
          </View>

          <View style={styles.actions}>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                { backgroundColor: C.primary, opacity: pressed || loading ? 0.8 : 1 },
              ]}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading
                ? <ActivityIndicator color="#EEEDFE" />
                : <Text style={styles.buttonText}>Entrar</Text>
              }
            </Pressable>

            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => [styles.link, { opacity: pressed ? 0.6 : 1 }]}
            >
              <Text style={[styles.linkText, { color: C.textSecondary }]}>
                No tengo cuenta aun
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 24,
    paddingBottom: 32,
    gap: 32,
  },
  header: { alignItems: 'center', gap: 12 },
  title: { fontSize: 22, fontWeight: '500', letterSpacing: -0.3 },
  subtitle: { fontSize: 14, textAlign: 'center', lineHeight: 22 },
  form: { gap: 16 },
  actions: { gap: 14, alignItems: 'center' },
  button: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: { color: '#EEEDFE', fontSize: 16, fontWeight: '500' },
  link: { paddingVertical: 8 },
  linkText: { fontSize: 14 },
});