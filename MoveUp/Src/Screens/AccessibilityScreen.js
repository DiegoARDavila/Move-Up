import { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../Components/ScreenHeader';
import ToggleRow from '../Components/ToggleRow';
import { colors, fonts, radius, spacing } from '../Theme';

const textSizes = [
  { id: 'normal', label: 'Normal', size: 16 },
  { id: 'large', label: 'Grande', size: 21 },
  { id: 'xlarge', label: 'Muito grande', size: 26 },
];

// Cada grupo de opções, na ordem do protótipo
const sections = [
  {
    title: 'Visão e movimento',
    options: [
      { key: 'contrast', label: 'Alto contraste', description: 'Aumenta contraste em 30%' },
      { key: 'reduceMotion', label: 'Reduzir animações', description: 'Menos transições e efeitos visuais' },
    ],
  },
  {
    title: 'Feedback sensorial',
    options: [
      { key: 'haptics', label: 'Feedback tátil (vibração)', description: 'Vibra ao concluir séries e treinos' },
      { key: 'screenReader', label: 'Leitor de tela', description: 'Compatível com TalkBack e VoiceOver' },
      { key: 'audio', label: 'Descrição em áudio', description: 'Narra os exercícios em voz alta' },
    ],
  },
];

export default function AccessibilityScreen({ navigation }) {
  // Só visual por enquanto: as preferências ainda não são salvas nem aplicadas
  const [textSize, setTextSize] = useState('normal');
  const [settings, setSettings] = useState({
    contrast: false,
    reduceMotion: false,
    haptics: true,
    screenReader: false,
    audio: false,
  });

  const toggle = (key) => setSettings((s) => ({ ...s, [key]: !s[key] }));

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
                onPress={() => setTextSize(t.id)}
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
                  value={settings[o.key]}
                  onValueChange={() => toggle(o.key)}
                />
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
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
});
