import { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius, makeStyles } from '../Theme';

export default function Input({ label, secureTextEntry, ...props }) {
  const [hidden, setHidden] = useState(!!secureTextEntry);
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.field}>
        <TextInput
          {...props}
          secureTextEntry={hidden}
          placeholderTextColor={colors.textMuted}
          style={styles.input}
        />
        {secureTextEntry && (
          <Pressable onPress={() => setHidden((h) => !h)} hitSlop={8} accessibilityLabel="Mostrar ou ocultar senha">
            <Ionicons name={hidden ? 'eye-off-outline' : 'eye-outline'} size={20} color={colors.textMuted} />
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = makeStyles(() => ({
  wrapper: { marginBottom: 16 },
  label: { color: colors.text, fontFamily: fonts.subtitle, fontSize: 14, marginBottom: 8 },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C1C1C',
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: 16,
    height: 56,
  },
  input: { flex: 1, color: colors.text, fontFamily: fonts.body, fontSize: 16 },
}));
