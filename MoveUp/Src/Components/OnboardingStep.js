import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Button from './Button';
import OptionCard from './OptionCard';
import { useProfile } from '../Context/ProfileContext';
import { colors, fonts, makeStyles } from '../Theme';

export default function OnboardingStep({ navigation, step, title, subtitle, options, nextRoute, field }) {
  const [selected, setSelected] = useState(null);
  const { setDraftField } = useProfile();

  const handleSelect = (option) => {
    setSelected(option.id);
    setDraftField(field, option);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        {step > 1 && (
          <Pressable onPress={() => navigation.goBack()} hitSlop={8} accessibilityLabel="Voltar">
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </Pressable>
        )}
        <Text style={styles.stepText}>Etapa {step} de 3</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${(step / 3) * 100}%` }]} />
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>

      <View style={styles.grid}>
        {options.map((o) => (
          <OptionCard
            key={o.id}
            icon={o.icon}
            label={o.label}
            selected={selected === o.id}
            onPress={() => handleSelect(o)}
          />
        ))}
      </View>

      <View style={styles.footer}>
        <Button title="Continuar" disabled={!selected} onPress={() => navigation.navigate(nextRoute)} />
      </View>
    </SafeAreaView>
  );
}

const styles = makeStyles(() => ({
  safe: { flex: 1, backgroundColor: colors.background, paddingHorizontal: 18 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12 },
  stepText: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 14 },
  track: { height: 4, borderRadius: 2, backgroundColor: colors.border, marginTop: 10 },
  fill: { height: 4, borderRadius: 2, backgroundColor: colors.primary },
  title: { color: colors.text, fontFamily: fonts.title, fontSize: 28, marginTop: 28 },
  subtitle: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 16, marginTop: 6, marginBottom: 24 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  footer: { flex: 1, justifyContent: 'flex-end', paddingBottom: 24 },
}));
