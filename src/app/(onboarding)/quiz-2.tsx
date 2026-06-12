// app/(onboarding)/quiz-2.tsx
// Cual describe mejor tu situacion?

import { ProgressBar } from '@/components/ui/ProgressBar';
import { QuizOption } from '@/components/ui/QuizOption';
import { Colors } from '@/constants/Colors';
import { setAnswer } from '@/store/quiz';
import { router } from 'expo-router';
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
  { id: 'student',       icon: 'school-outline',          label: 'Estudiante'                      },
  { id: 'working',       icon: 'briefcase-outline',        label: 'Trabajando, pero buscando mas'   },
  { id: 'searching',     icon: 'magnify',                  label: 'Buscando mi camino'              },
  { id: 'entrepreneur',  icon: 'rocket-launch-outline',    label: 'Quiero emprender'                },
];

export default function Quiz2() {
  const scheme = useColorScheme();
  const C = scheme === 'dark' ? Colors.dark : Colors.light;
  const [selected, setSelected] = useState<string | null>(null);

  function handleContinue() {
    if (!selected) return;
    setAnswer('situation', selected);
    router.push('/(onboarding)/quiz-3');
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: C.background }]}>
      <ProgressBar total={3} current={2} />

      <View style={styles.header}>
        <Text style={[styles.step, { color: C.textMuted }]}>PASO 2 DE 3</Text>
        <Text style={[styles.question, { color: C.text }]}>
          Cual describe mejor tu situacion ahora?
        </Text>
      </View>

      <View style={styles.list}>
        {OPTIONS.map(opt => (
          <QuizOption
            key={opt.id}
            icon={opt.icon}
            label={opt.label}
            selected={selected === opt.id}
            onPress={() => setSelected(opt.id)}
            layout="list"
          />
        ))}
      </View>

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
          Continuar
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
  button: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '500',
  },
});