import { Pressable, Text } from 'react-native';
import { colors, fonts, radius, makeStyles } from '../Theme';

export default function OptionCard({ icon, label, selected, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={[styles.card, selected && styles.selected]}
    >
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = makeStyles(() => ({
  card: {
    width: '48%',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: 16,
    minHeight: 84,
    justifyContent: 'space-between',
  },
  selected: { borderColor: colors.primary, backgroundColor: colors.primaryDark },
  icon: { fontSize: 22 },
  label: { color: colors.text, fontFamily: fonts.title, fontSize: 16, marginTop: 8 },
}));
