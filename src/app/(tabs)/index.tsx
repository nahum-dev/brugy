// app/(tabs)/index.tsx
// Placeholder del Home — Sprint 4 lo construye completo

import { Colors } from '@/constants/Colors';
import { useAuth } from '@/context/AuthContext';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const scheme = useColorScheme();
  const C = scheme === 'dark' ? Colors.dark : Colors.light;
  const { user } = useAuth();

  const name = user?.user_metadata?.name ?? user?.email ?? 'por ahi';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: C.background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: C.text }]}>
          Hola, {name}
        </Text>
        <Text style={[styles.subtitle, { color: C.textSecondary }]}>
          Tu cuenta esta lista y tus respuestas se guardaron.
        </Text>
        <Text style={[styles.note, { color: C.textMuted }]}>
          El Home completo se construye en el Sprint 4.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
    gap: 10,
  },
  title: { fontSize: 24, fontWeight: '500', textAlign: 'center' },
  subtitle: { fontSize: 14, textAlign: 'center', lineHeight: 22 },
  note: { fontSize: 12, textAlign: 'center', marginTop: 8 },
});