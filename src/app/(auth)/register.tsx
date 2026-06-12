// app/(auth)/register.tsx
// Registro suave: se activa despues de completar el quiz

import { BrugyLogo } from '@/components/ui/BrugyLogo';
import { InputField } from '@/components/ui/InputField';
import { Colors } from '@/constants/Colors';
import { useAuth } from '@/context/AuthContext';
import { getAnswers, resetAnswers } from '@/store/quiz';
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

export default function RegisterScreen() {
  const scheme = useColorScheme();
  const C = scheme === 'dark' ? Colors.dark : Colors.light;
  const { signUp, saveQuizAnswers } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleRegister() {
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Completa todos los campos para continuar.');
      return;
    }
    if (password.length < 6) {
      setError('La contrasena debe tener al menos 6 caracteres.');
      return;
    }

    setLoading(true);
    setError(null);

    const { error: signUpError } = await signUp(
      email.trim(), password, name.trim()
    );

    if (signUpError) {
      setError('Hubo un error al crear tu cuenta. Intenta de nuevo.');
      setLoading(false);
      return;
    }

    const answers = getAnswers();
    await saveQuizAnswers(answers);
    resetAnswers();
    setLoading(false);
    // El AuthContext maneja la navegacion automaticamente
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
              Guarda tu resultado
            </Text>
            <Text style={[styles.subtitle, { color: C.textSecondary }]}>
              Ori ya sabe quien eres. Crea tu cuenta{'\n'}
              para no perder tu progreso.
            </Text>
          </View>

          <View style={styles.form}>
            <InputField
              label="TU NOMBRE"
              placeholder="Como te llamas?"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              returnKeyType="next"
            />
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
              placeholder="Minimo 6 caracteres"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              returnKeyType="done"
              onSubmitEditing={handleRegister}
              error={error}
            />
          </View>

          <View style={styles.actions}>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                { backgroundColor: C.primary, opacity: pressed || loading ? 0.8 : 1 },
              ]}
              onPress={handleRegister}
              disabled={loading}
            >
              {loading
                ? <ActivityIndicator color="#EEEDFE" />
                : <Text style={styles.buttonText}>Crear mi cuenta</Text>
              }
            </Pressable>

            <Pressable
              onPress={() => router.push('/(auth)/login')}
              style={({ pressed }) => [styles.link, { opacity: pressed ? 0.6 : 1 }]}
            >
              <Text style={[styles.linkText, { color: C.textSecondary }]}>
                Ya tengo cuenta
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