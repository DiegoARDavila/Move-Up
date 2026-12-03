import { View, Text, Switch } from 'react-native';
import { colors, fonts, radius, spacing, makeStyles } from '../Theme';

// Linha com título, descrição e interruptor
export default function ToggleRow({ label, description, value, onValueChange }) {
  return (
    <View style={styles.row}>
      <View style={styles.info}>
        <Text style={styles.label}>{label}</Text>
        {description ? <Text style={styles.description}>{description}</Text> : null}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor="#FFFFFF"
        accessibilityRole="switch"
        accessibilityLabel={label}
        accessibilityHint={description}
      />
    </View>
  );
}

const styles = makeStyles(() => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
  },
  info: { flex: 1 },
  label: { color: colors.text, fontFamily: fonts.title, fontSize: 16 },
  description: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 13, marginTop: 3 },
}));
