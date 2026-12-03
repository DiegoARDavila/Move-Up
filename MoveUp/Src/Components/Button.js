import { Pressable, Text } from 'react-native';
import { colors, fonts, radius, makeStyles } from '../Theme';

export default function Button({ title, onPress, variant = 'primary', disabled, style }) {
  const outline = variant === 'outline';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      style={({ pressed }) => [
        styles.base,
        outline ? styles.outline : styles.primary,
        disabled && styles.disabled,
        pressed && { opacity: 0.85 },
        style,
      ]}
    >
      <Text style={[styles.text, outline && styles.textOutline]}>{title}</Text>
    </Pressable>
  );
}

const styles = makeStyles(() => ({
  base: { height: 56, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  primary: { backgroundColor: colors.primary },
  outline: { borderWidth: 1, borderColor: colors.border },
  disabled: { opacity: 0.4 },
  text: { color: colors.text, fontFamily: fonts.title, fontSize: 16 },
  textOutline: { color: colors.textMuted, fontFamily: fonts.body },
}));
