import { Colors } from '@/constants/Colors';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ComunidadScreen() {
  const C = (useColorScheme() === 'dark' ? Colors.dark : Colors.light);
  return (
    <SafeAreaView style={[styles.c, { backgroundColor: C.background }]}>
      <View style={styles.v}>
        <Text style={[styles.t, { color: C.text }]}>Comunidad</Text>
        <Text style={[styles.s, { color: C.textMuted }]}>Sprint 1.1</Text>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  c: { flex: 1 },
  v: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 8 },
  t: { fontSize: 20, fontWeight: '500' },
  s: { fontSize: 13 },
});