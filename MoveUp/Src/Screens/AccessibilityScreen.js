import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../Components/ScreenHeader';
import ToggleRow from '../Components/ToggleRow';
import { useAccessibility } from '../Context/AccessibilityContext';
import { colors, fonts, radius, spacing, makeStyles } from '../Theme';

// Os tamanhos de exemplo ("Aa") são fixos de propósito: mostram a diferença entre as opções
const textSizes = [
  { id: 'normal', label: 'Normal', size: 16 },
  { id: 'large', label: 'Grande', size: 21 },
  { id: 'xlarge', label: 'Muito grande', size: 26 },
];

const sections = [
  {
    title: 'Visão e movimento',
    options: [
      { key: 'contrast', label: 'Alto contraste', description: 'Cores mais fortes e bordas bem visíveis' },
      { key: 'reduceMotion', label: 'Reduzir animações', description: 'Menos transições e efeitos visuais' },
    ],
  },
  {
    title: 'Feedback sensorial',
    options: [
      { key: 'haptics', label: 'Feedback tátil (vibração)', description: 'Vibra ao concluir séries e treinos' },
      { key: 'audio', label: 'Descrição em áudio', description: 'Narra os exercícios em voz alta' },
    ],
  },
];

export default function AccessibilityScreen({ navigation }) {
  const a11y = useAccessibility();
  const { textSize, update, haptic, speak, screenReaderOn, openSystemSettings } = a11y;

  const current = (key) => (key === 'reduceMotion' ? a11y.reduceMotionSetting : a11y[key]);

  const toggle = (key) => {
    const next = !current(key);
    update(key, next);
    if (key === 'haptics' && next) {
      // Pequeno teste para a pessoa sentir que a vibração está ligada
      setTimeout(() => haptic('medium'), 50);
    }
    if (key === 'audio' && next) {
      setTimeout(() => speak('Descrição em áudio ativada.'), 50);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ScreenHeader title="Acessibilidade" onBack={() => navigation.goBack()} />

        <Text style={styles.section}>Tamanho do texto</Text>
        <View style={styles.sizes}>
          {textSizes.map((t) => {
            const selected = textSize === t.id;
            return (
              <Pressable
                key={t.id}
                onPress={() => update('textSize', t.id)}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                accessibilityLabel={`Texto ${t.label}`}
                style={[styles.sizeCard, selected && styles.sizeCardActive]}
              >
                <Text style={[styles.sizeSample, { fontSize: t.size }]}>Aa</Text>
                <Text style={styles.sizeLabel}>{t.label}</Text>
              </Pressable>
            );
          })}
        </View>

        {sections.map((section) => (
          <View key={section.title}>
            <Text style={styles.section}>{section.title}</Text>
            <View style={styles.group}>
              {section.options.map((o) => (
                <ToggleRow
                  key={o.key}
                  label={o.label}
                  description={o.description}
                  value={!!current(o.key)}
                  onValueChange={() => toggle(o.key)}
                />
              ))}
              {section.title === 'Feedback sensorial' && (
                <ToggleRow
                  label="Leitor de tela"
                  description={
                    screenReaderOn
                      ? 'Ativo no aparelho (TalkBack/VoiceOver). Toque para abrir os ajustes.'
                      : 'Desativado no aparelho. Toque para abrir os ajustes de acessibilidade.'
                  }
                  value={screenReaderOn}
                  onValueChange={openSystemSettings}
                />
              )}
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = makeStyles(() => ({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 18, paddingBottom: spacing.xl },
  section: {
    color: colors.textMuted,
    fontFamily: fonts.subtitle,
    fontSize: 14,
    marginTop: spacing.md,
    marginBottom: spacing.sm + 4,
  },
  group: { gap: 12 },

  sizes: { flexDirection: 'row', gap: 12 },
  sizeCard: {
    flex: 1,
    height: 92,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
  },
  sizeCardActive: { borderColor: colors.primary, backgroundColor: colors.primaryDark },
  sizeSample: { color: colors.text, fontFamily: fonts.title },
  sizeLabel: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 13, marginTop: 6 },
}));