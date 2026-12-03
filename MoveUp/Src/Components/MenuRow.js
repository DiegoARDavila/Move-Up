import { Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius, spacing, makeStyles } from '../Theme';

const DANGER = '#F87171';

// Linha de menu com seta. Use danger para ações como "Sair da conta".
export default function MenuRow({ label, onPress, danger = false, showChevron = true }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Text style={[styles.label, danger && { color: DANGER }]}>{label}</Text>
      {showChevron && <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />}
    </Pressable>
  );
}

const styles = makeStyles(() => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 60,
  },
  pressed: { opacity: 0.8 },
  label: { color: colors.text, fontFamily: fonts.title, fontSize: 16 },
}));
