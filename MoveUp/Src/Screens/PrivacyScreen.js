import { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from '../Components/ScreenHeader';
import ToggleRow from '../Components/ToggleRow';
import MenuRow from '../Components/MenuRow';
import comingSoon from '../Utils/ComingSoon';
import { colors, fonts, spacing, makeStyles } from '../Theme';

const permissions = [
  { key: 'health', label: 'Compartilhar dados de saúde', description: 'Compartilha com profissionais conectados' },
  { key: 'analytics', label: 'Análise de uso anônima', description: 'Ajuda a melhorar o app sem identificar você' },
  { key: 'personalization', label: 'Personalização de conteúdo', description: 'Usamos seu histórico para recomendar treinos' },
];

const dataActions = ['Baixar meus dados', 'Ver dados coletados', 'Solicitar exclusão de conta'];

export default function PrivacyScreen({ navigation }) {
  // Só visual por enquanto: as permissões ainda não são salvas
  const [settings, setSettings] = useState({
    health: false,
    analytics: true,
    personalization: true,
  });

  const toggle = (key) => setSettings((s) => ({ ...s, [key]: !s[key] }));

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ScreenHeader title="Privacidade e dados" onBack={() => navigation.goBack()} />

        <Text style={styles.intro}>Você tem controle total sobre seus dados.</Text>
        <Text style={styles.introText}>
          Veja o que coletamos e como usamos cada informação.
        </Text>

        <View style={[styles.group, { marginTop: spacing.lg }]}>
          {permissions.map((p) => (
            <ToggleRow
              key={p.key}
              label={p.label}
              description={p.description}
              value={settings[p.key]}
              onValueChange={() => toggle(p.key)}
            />
          ))}
        </View>

        <Text style={styles.section}>Seus dados</Text>
        <View style={styles.group}>
          {dataActions.map((label) => (
            <MenuRow key={label} label={label} onPress={comingSoon} />
          ))}
        </View>

        <View style={styles.note}>
          <Ionicons name="checkmark" size={18} color={colors.success} />
          <Text style={styles.noteText}>
            Seus dados são protegidos e você controla as permissões.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = makeStyles(() => ({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 18, paddingBottom: spacing.xl },

  intro: { color: colors.text, fontFamily: fonts.title, fontSize: 18 },
  introText: {
    color: colors.textMuted,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 6,
  },

  section: {
    color: colors.textMuted,
    fontFamily: fonts.subtitle,
    fontSize: 14,
    marginTop: spacing.lg,
    marginBottom: spacing.sm + 4,
  },
  group: { gap: 12 },

  note: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: spacing.lg,
  },
  noteText: { flex: 1, color: colors.textMuted, fontFamily: fonts.body, fontSize: 14 },
}));
