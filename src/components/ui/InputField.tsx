// components/ui/InputField.tsx
// Campo de texto reutilizable con label, error y soporte dark/light

import { Colors } from '@/constants/Colors';
import {
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    useColorScheme,
    View,
} from 'react-native';

interface InputFieldProps extends TextInputProps {
  label: string;
  error?: string | null;
}

export function InputField({ label, error, ...props }: InputFieldProps) {
  const scheme = useColorScheme();
  const C = scheme === 'dark' ? Colors.dark : Colors.light;

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: C.textMuted }]}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: C.backgroundInput,
            borderColor: error ? '#E05252' : C.border,
            color: C.text,
          },
        ]}
        placeholderTextColor={C.textMuted}
        {...props}
      />
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 6 },
  label: {
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.4,
  },
  input: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    fontSize: 15,
    borderWidth: 1,
  },
  error: {
    fontSize: 12,
    color: '#E05252',
  },
});