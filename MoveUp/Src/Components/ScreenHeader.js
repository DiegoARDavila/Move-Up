import { Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, spacing, makeStyles } from '../Theme';

// Cabeçalho "‹ Título" usado nas telas internas
export default function ScreenHeader({ title, onBack }) {
  return (
    <Pressable
      onPress={onBack}
      style={styles.back}
      accessibilityRole="button"
      accessibilityLabel={`Voltar, ${title}`}
      hitSlop={8}
    >
      <Ionicons name="chevron-back" size={24} color={colors.text} />
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}

const styles = makeStyles(() => ({
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  title: { color: colors.text, fontFamily: fonts.title, fontSize: 24 },
}));
