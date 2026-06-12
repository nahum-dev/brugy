// components/ui/QuizOption.tsx
// Tarjeta seleccionable del quiz: modo grid (2x2) y modo lista

import { Colors } from '@/constants/Colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, useColorScheme } from 'react-native';

interface QuizOptionProps {
  icon: string;
  label: string;
  selected: boolean;
  onPress: () => void;
  layout?: 'grid' | 'list';
}

export function QuizOption({
  icon,
  label,
  selected,
  onPress,
  layout = 'grid',
}: QuizOptionProps) {
  const scheme = useColorScheme();
  const C = scheme === 'dark' ? Colors.dark : Colors.light;
  const isGrid = layout === 'grid';

  return (
    <Pressable
      style={({ pressed }) => [
        isGrid ? styles.gridCard : styles.listCard,
        {
          backgroundColor: selected ? C.primary : C.backgroundCard,
          borderColor: selected ? C.primary : C.border,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
      onPress={onPress}
    >
      <MaterialCommunityIcons
        name={icon as any}
        size={isGrid ? 28 : 22}
        color={selected ? '#EEEDFE' : C.textSecondary}
      />
      <Text
        style={[
          isGrid ? styles.gridLabel : styles.listLabel,
          {
            color: selected ? '#EEEDFE' : C.text,
            fontWeight: selected ? '500' : '400',
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  gridCard: {
    flex: 1,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    minHeight: 100,
  },
  gridLabel: {
    fontSize: 13,
    textAlign: 'center',
  },
  listCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
  },
  listLabel: {
    fontSize: 14,
    flex: 1,
  },
});