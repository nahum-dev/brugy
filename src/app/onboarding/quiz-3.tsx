// app/(onboarding)/quiz-3.tsx
// Que quieres lograr? — Ori aparece cuando el usuario selecciona

import { BrugyLogo } from '@/components/ui/BrugyLogo';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { QuizOption } from '@/components/ui/QuizOption';
import { Colors } from '@/constants/Colors';
import { setAnswer } from '@/store/quiz';
import { useState } from 'react';
import {
    Pressable,
    StyleSheet,
    Text,
    useColorScheme,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const OPTIONS = [
  { id: 'path',    icon: 'compass-outline',       label: 'Encontrar mi camino de vida'    },
  { id: 'skills',  icon: 'lightning-bolt',         label: 'Desarrollar habilidades reales' },
  { id: 'connect', icon: 'account-group-outline',  label: 'Conectar con gente como yo'     },
  { id: 'venture', icon: 'chart-line',             label: 'Validar si soy para emprender'  },
];

export default function Quiz3() {
  const scheme = useColorScheme();
  const C = scheme === 'dark' ? Colors.dark : Colors.light;
  const [selected, setSelected] = useState<string | null>(null);

  function handleSelect(id: string) {
    setSelected(id);
    setAnswer('goal', id);
  }

  function handleContinue() {
    if (!selected) return;
    // TODO Sprint 2: navegar al registro
    console.log('Quiz completo. Respuestas guardadas.');
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: C.background }]}>
      <ProgressBar total={3} current={3} />

      <View style={styles.header}>
        <Text style={[styles.step, { color: C.textMuted }]}>PASO 3 DE 3</Text>
        <Text style={[styles.question, { color: C.text }]}>
          Que quieres lograr aqui?
        </Text>
      </View>

      <View style={styles.list}>
        {OPTIONS.map(opt => (
          <QuizOption
            key={opt.id}
            icon={opt.icon}
            label={opt.label}
            selected={selected === opt.id}
            onPress={() => handleSelect(opt.id)}
            layout="list"
          />
        ))}
      </View>

      {/* Ori aparece al seleccionar cualquier opcion */}
      {selected && (
        <View style={[
          styles.oriCard,
          { backgroundColor: C.backgroundCard, borderColor: C.primary },
        ]}>
          <BrugyLogo size={34} />
          <View style={styles.oriText}>
            <Text style={[styles.oriName, { color: C.primary }]}>Ori</Text>
            <Text style={[styles.oriMessage, { color: C.text }]}>
              "Ya te vi. Tenemos mucho que hacer."
            </Text>
          </View>
        </View>
      )}

      <Pressable
        style={({ pressed }) => [
          styles.button,
          {
            backgroundColor: selected ? C.green : C.border,
            opacity: pressed ? 0.85 : 1,
          },
        ]}
        onPress={handleContinue}
        disabled={!selected}
      >
        <Text style={[styles.buttonText,
          { color: selected ? '#EAF3DE' : C.textMuted }]}>
          Ver mi resultado
        </Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },
  header: {
    marginTop: 20,
    marginBottom: 24,
    gap: 8,
  },
  step: {
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.4,
  },
  question: {
    fontSize: 20,
    fontWeight: '500',
    lineHeight: 28,
  },
  list: {
    flex: 1,
    gap: 10,
    justifyContent: 'center',
  },
  oriCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    marginTop: 14,
  },
  oriText: {
    flex: 1,
    gap: 2,
  },
  oriName: {
    fontSize: 12,
    fontWeight: '500',
  },
  oriMessage: {
    fontSize: 13,
    lineHeight: 20,
    fontStyle: 'italic',
  },
  button: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '500',
  },
});