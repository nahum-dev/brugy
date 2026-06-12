// app/(onboarding)/quiz-1.tsx
// Como te sientes con tu futuro?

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
  { id: 'lost',       icon: 'compass-off',          label: 'Perdido/a'    },
  { id: 'confused',   icon: 'help-circle-outline',   label: 'Confundido/a' },
  { id: 'ideas',      icon: 'lightbulb-on-outline',  label: 'Con ideas'    },
  { id: 'frustrated', icon: 'emoticon-sad-outline',  label: 'Frustrado/a'  },
];

export default function Quiz1() {
  const scheme = useColorScheme();
  const C = scheme === 'dark' ? Colors.dark : Colors.light;
  const [selected, setSelected] = useState<string | null>(null);

  function handleContinue() {
    if (!selected) return;
    setAnswer('feeling', selected);
    router.push('/(onboarding)/quiz-2');
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: C.background }]}>
      <ProgressBar total={3} current={1} />

      <View style={styles.header}>
        <Text style={[styles.step, { color: C.textMuted }]}>PASO 1 DE 3</Text>
        <Text style={[styles.question, { color: C.text }]}>
          Como te sientes con tu futuro ahora mismo?
        </Text>
      </View>

      <View style={styles.grid}>
        <View style={styles.row}>
          {OPTIONS.slice(0, 2).map(opt => (
            <QuizOption
              key={opt.id}
              icon={opt.icon}
              label={opt.label}
              selected={selected === opt.id}
              onPress={() => setSelected(opt.id)}
              layout="grid"
            />
          ))}
        </View>
        <View style={styles.row}>
          {OPTIONS.slice(2, 4).map(opt => (
            <QuizOption
              key={opt.id}
              icon={opt.icon}
              label={opt.label}
              selected={selected === opt.id}
              onPress={() => setSelected(opt.id)}
              layout="grid"
            />
          ))}
        </View>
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
  grid: {
    flex: 1,
    gap: 10,
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    gap: 10,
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