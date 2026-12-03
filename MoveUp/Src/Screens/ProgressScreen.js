import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  weeklyGoal,
  workoutsThisWeek,
  workoutsPerWeek,
  streakDays,
  workoutsThisMonth,
} from '../Data/Stats';
import { colors, fonts, radius, spacing, makeStyles } from '../Theme';

const BAR_AREA = 150;

export default function ProgressScreen() {
  const goalRatio = Math.min(workoutsThisWeek / weeklyGoal, 1);
  const maxValue = Math.max(weeklyGoal, ...workoutsPerWeek);

  const achievements = [
    { value: `${streakDays} dias`, label: 'Sequência atual' },
    { value: `${workoutsThisMonth} treinos`, label: 'Concluídos este mês' },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Progresso</Text>
        <Text style={styles.subtitle}>Acompanhe sua evolução sem comparações.</Text>

        {/* Consistência */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>CONSISTÊNCIA</Text>
          <View style={styles.goalRow}>
            <Text style={styles.goalValue}>
              {workoutsThisWeek} / {weeklyGoal}
            </Text>
            <Text style={styles.goalText}>treinos na meta semanal</Text>
          </View>
          <View
            style={styles.track}
            accessibilityLabel={`${workoutsThisWeek} de ${weeklyGoal} treinos na meta semanal`}
          >
            <View style={[styles.fill, { width: `${goalRatio * 100}%` }]} />
          </View>
        </View>

        {/* Treinos por semana */}
        <Text style={styles.sectionTitle}>Treinos por semana</Text>
        <View style={[styles.card, styles.chart]}>
          <View style={[styles.bars, { height: BAR_AREA }]}>
            {workoutsPerWeek.map((value, i) => (
              <View
                key={i}
                style={styles.barColumn}
                accessibilityLabel={`Semana ${i + 1}: ${value} treinos`}
              >
                <View
                  style={[styles.bar, { height: Math.max((value / maxValue) * BAR_AREA, 8) }]}
                />
              </View>
            ))}
          </View>
          <View style={styles.labels}>
            {workoutsPerWeek.map((value, i) => (
              <Text key={i} style={styles.barLabel}>
                {value}
              </Text>
            ))}
          </View>
        </View>

        {/* Conquistas */}
        <Text style={styles.sectionTitle}>Conquistas</Text>
        <View style={styles.row}>
          {achievements.map((a) => (
            <View key={a.label} style={[styles.card, styles.achievement]}>
              <Text style={styles.achievementValue}>{a.value}</Text>
              <Text style={styles.achievementLabel}>{a.label}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = makeStyles(() => ({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 18, paddingBottom: spacing.xl },

  title: { color: colors.text, fontFamily: fonts.title, fontSize: 30, marginTop: spacing.lg },
  subtitle: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 16, marginTop: 4 },

  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
  },

  cardLabel: {
    color: colors.textMuted,
    fontFamily: fonts.subtitle,
    fontSize: 12,
    letterSpacing: 0.5,
  },
  goalRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 6 },
  goalValue: { color: colors.text, fontFamily: fonts.title, fontSize: 40 },
  goalText: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 15 },
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
    marginTop: spacing.md,
    overflow: 'hidden',
  },
  fill: { height: 8, borderRadius: 4, backgroundColor: colors.primary },

  sectionTitle: {
    color: colors.text,
    fontFamily: fonts.title,
    fontSize: 22,
    marginTop: spacing.lg + 4,
    marginBottom: spacing.md,
  },

  chart: { paddingVertical: spacing.lg },
  bars: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  barColumn: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  bar: { width: 24, borderRadius: 8, backgroundColor: colors.primary },
  labels: { flexDirection: 'row', marginTop: spacing.sm + 4 },
  barLabel: {
    flex: 1,
    textAlign: 'center',
    color: colors.textMuted,
    fontFamily: fonts.body,
    fontSize: 13,
  },

  row: { flexDirection: 'row', gap: 12 },
  achievement: { flex: 1 },
  achievementValue: { color: colors.text, fontFamily: fonts.title, fontSize: 22 },
  achievementLabel: {
    color: colors.textMuted,
    fontFamily: fonts.body,
    fontSize: 14,
    marginTop: 6,
  },
}));
