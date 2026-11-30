import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../Components/ScreenHeader';
import MenuRow from '../Components/MenuRow';
import { workoutsThisWeek } from '../Data/Stats';
import { colors, fonts, radius, spacing } from '../Theme';

// Dados de exemplo (depois virão do perfil salvo no cadastro/onboarding)
const user = {
  name: 'Guilherme',
  level: 'Intermediário',
  goal: 'Saúde geral',
};

export default function ProfileScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ScreenHeader title="Perfil" onBack={() => navigation.goBack()} />

        <View style={styles.profile}>
          <View style={styles.avatar} accessibilityLabel={`Avatar de ${user.name}`}>
            <Text style={styles.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.meta}>Treino adaptado • {user.level}</Text>
          </View>
        </View>

        <View style={styles.goalCard}>
          <Text style={styles.goalLabel}>OBJETIVO</Text>
          <Text style={styles.goalValue}>{user.goal}</Text>
          <Text style={styles.goalMeta}>{workoutsThisWeek} treinos esta semana</Text>
        </View>

        <View style={styles.menu}>
          <MenuRow
            label="Meus treinos"
            onPress={() => navigation.navigate('Main', { screen: 'Workouts' })}
          />
          <MenuRow label="Configurações" onPress={() => navigation.navigate('Settings')} />
          <MenuRow label="Acessibilidade" onPress={() => navigation.navigate('Accessibility')} />
          <MenuRow label="Privacidade e dados" onPress={() => navigation.navigate('Privacy')} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 18, paddingBottom: spacing.xl },

  profile: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  avatar: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: colors.text, fontFamily: fonts.title, fontSize: 36 },
  profileInfo: { flex: 1 },
  name: { color: colors.text, fontFamily: fonts.title, fontSize: 26 },
  meta: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 15, marginTop: 4 },

  goalCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginTop: spacing.lg,
  },
  goalLabel: {
    color: colors.textMuted,
    fontFamily: fonts.subtitle,
    fontSize: 12,
    letterSpacing: 0.5,
  },
  goalValue: { color: colors.text, fontFamily: fonts.title, fontSize: 22, marginTop: 6 },
  goalMeta: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 14, marginTop: 4 },

  menu: { gap: 12, marginTop: spacing.md },
});