import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius, spacing } from '../Theme';

// Dados de exemplo (depois virão do armazenamento)
const user = { name: 'Guilherme' };

const nextWorkout = {
  id: 'forca-superior',
  title: 'Força Superior',
  minutes: 42,
  exercises: 8,
};

const recommended = {
  id: 'mobilidade',
  title: 'Mobilidade e Flexibilidade',
  minutes: 30,
  level: 'Iniciante',
};

// Altura relativa de cada dia (0 a 1) e se o treino foi feito
const week = [
  { day: 'Seg', height: 0.55, done: true },
  { day: 'Ter', height: 0.85, done: true },
  { day: 'Qua', height: 0.65, done: true },
  { day: 'Qui', height: 1, done: true },
  { day: 'Sex', height: 0.5, done: false },
  { day: 'Sáb', height: 0.75, done: false },
  { day: 'Dom', height: 0.35, done: false },
];

const quickAccess = [
  { label: 'Treinos', icon: 'add', route: 'Login' },
  { label: 'Histórico', icon: 'square-outline', route: 'History' },
  { label: 'Progresso', icon: 'bar-chart-outline', route: 'Progress' },
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Bom dia';
  if (hour < 18) return 'Boa tarde';
  return 'Boa noite';
}

export default function HomeScreen({ navigation }) {
  const doneCount = week.filter((d) => d.done).length;
  const BAR_AREA = 130;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Topo: perfil e notificações */}
        <View style={styles.topBar}>
          <Pressable
            onPress={() => navigation.navigate('Profile')}
            accessibilityRole="button"
            accessibilityLabel="Abrir perfil"
            hitSlop={8}
          >
            <Ionicons name="person-circle" size={44} color={colors.text} />
          </Pressable>
          <Pressable
            onPress={() => navigation.navigate('Notifications')}
            accessibilityRole="button"
            accessibilityLabel="Abrir notificações"
            hitSlop={8}
          >
            <Ionicons name="notifications-outline" size={26} color={colors.text} />
          </Pressable>
        </View>

        {/* Saudação */}
        <View style={styles.greeting}>
          <Text style={styles.title}>
            {getGreeting()}, {user.name}!
          </Text>
          <Text style={styles.subtitle}>Vamos treinar hoje?</Text>
        </View>

        {/* Próximo treino */}
        <View style={styles.nextCard}>
          <View style={styles.nextInfo}>
            <Text style={styles.nextLabel}>PRÓXIMO TREINO</Text>
            <Text style={styles.nextTitle}>{nextWorkout.title}</Text>
            <Text style={styles.nextMeta}>
              {nextWorkout.minutes} min • {nextWorkout.exercises} exercícios
            </Text>
          </View>
          <Pressable
            style={({ pressed }) => [styles.startButton, pressed && styles.pressed]}
            onPress={() => navigation.navigate('WorkoutDetail', { id: nextWorkout.id })}
            accessibilityRole="button"
            accessibilityLabel={`Começar treino ${nextWorkout.title}`}
          >
            <Text style={styles.startText}>Começar</Text>
          </Pressable>
        </View>

        {/* Sua semana */}
        <Text style={styles.sectionTitle}>Sua semana</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Consistência</Text>
          <Text style={styles.cardSubtitle}>
            {doneCount} treinos esta semana
          </Text>
          <View style={[styles.bars, { height: BAR_AREA }]}>
            {week.map((d) => (
              <View
                key={d.day}
                accessibilityLabel={`${d.day}: ${d.done ? 'treino concluído' : 'sem treino'}`}
                style={[
                  styles.bar,
                  {
                    height: BAR_AREA * d.height,
                    backgroundColor: d.done ? colors.primary : '#6B6B6B',
                  },
                ]}
              />
            ))}
          </View>
        </View>

        {/* Recomendado */}
        <Text style={styles.sectionTitle}>Recomendado para você</Text>
        <Pressable
          style={({ pressed }) => [styles.card, styles.recommended, pressed && styles.pressed]}
          onPress={() => navigation.navigate('WorkoutDetail', { id: recommended.id })}
          accessibilityRole="button"
        >
          <View>
            <Text style={styles.recTitle}>{recommended.title}</Text>
            <Text style={styles.cardSubtitle}>
              {recommended.minutes} min • {recommended.level}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
        </Pressable>

        {/* Acesso rápido */}
        <Text style={styles.sectionTitle}>Acesso rápido</Text>
        <View style={styles.quickRow}>
          {quickAccess.map((item) => (
            <Pressable
              key={item.label}
              style={({ pressed }) => [styles.quickCard, pressed && styles.pressed]}
              onPress={() => navigation.navigate(item.route)}
              accessibilityRole="button"
              accessibilityLabel={`Ir para ${item.label}`}
            >
              <Ionicons name={item.icon} size={24} color={colors.primary} />
              <Text style={styles.quickLabel}>{item.label}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.lg - 4, paddingBottom: spacing.xl },
  pressed: { opacity: 0.8 },

  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
  },

  greeting: { marginTop: spacing.lg },
  title: { color: colors.text, fontFamily: fonts.title, fontSize: 26 },
  subtitle: {
    color: colors.textMuted,
    fontFamily: fonts.body,
    fontSize: 16,
    marginTop: 2,
  },

  nextCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.primaryDark,
    borderRadius: radius.lg,
    padding: spacing.lg - 4,
    marginTop: spacing.lg,
  },
  nextInfo: { flex: 1, paddingRight: spacing.sm },
  nextLabel: {
    color: '#7DB8FF',
    fontFamily: fonts.subtitle,
    fontSize: 12,
    letterSpacing: 0.5,
  },
  nextTitle: {
    color: colors.text,
    fontFamily: fonts.title,
    fontSize: 22,
    marginTop: 4,
  },
  nextMeta: {
    color: colors.textMuted,
    fontFamily: fonts.body,
    fontSize: 14,
    marginTop: 4,
  },
  startButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  startText: { color: colors.text, fontFamily: fonts.title, fontSize: 15 },

  sectionTitle: {
    color: colors.text,
    fontFamily: fonts.title,
    fontSize: 20,
    marginTop: spacing.lg,
    marginBottom: spacing.sm + 4,
  },

  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  cardTitle: { color: colors.text, fontFamily: fonts.title, fontSize: 18 },
  cardSubtitle: {
    color: colors.textMuted,
    fontFamily: fonts.body,
    fontSize: 14,
    marginTop: 2,
  },

  bars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  bar: { width: 32, borderRadius: 8 },

  recommended: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.lg - 4,
  },
  recTitle: { color: colors.text, fontFamily: fonts.title, fontSize: 18 },

  quickRow: { flexDirection: 'row', gap: spacing.sm + 4 },
  quickCard: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
  },
  quickLabel: { color: colors.text, fontFamily: fonts.subtitle, fontSize: 14 },
});
