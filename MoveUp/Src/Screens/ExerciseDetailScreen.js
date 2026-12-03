import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getExerciseById, parsePrescription } from '../Data/Workouts';
import { colors, fonts, radius, spacing, makeStyles } from '../Theme';

const REST_SECONDS = 90;

export default function ExerciseDetailScreen({ navigation, route }) {
  const exercise = getExerciseById(route.params?.id);

  if (!exercise) {
    return (
      <SafeAreaView style={styles.safe}>
        <Header title="Exercício" onBack={() => navigation.goBack()} />
        <Text style={styles.empty}>Exercício não encontrado.</Text>
      </SafeAreaView>
    );
  }

  const { totalSets, reps, unit } = parsePrescription(exercise.prescription);

  const prescription = [
    { value: totalSets, label: 'séries' },
    { value: reps, label: unit === 'segundos' ? 'seg' : 'reps' },
    { value: `${REST_SECONDS}s`, label: 'descanso' },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <Header title={exercise.name} onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Ionicons name="trending-up" size={64} color={colors.text} />
        </View>

        <Text style={styles.muscle}>{exercise.muscle.toUpperCase()}</Text>
        <Text style={styles.title}>{exercise.name}</Text>

        <Text style={styles.sectionTitle}>Como fazer</Text>
        <Text style={styles.body}>{exercise.howTo}</Text>

        <Text style={styles.sectionTitle}>Prescrição</Text>
        <View style={styles.row}>
          {prescription.map((p) => (
            <View key={p.label} style={styles.statCard}>
              <Text style={styles.statValue}>{p.value}</Text>
              <Text style={styles.statLabel}>{p.label}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Adaptação</Text>
        <View style={styles.adaptCard}>
          <Text style={styles.body}>Ajuste a carga e a amplitude ao seu conforto.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Header({ title, onBack }) {
  return (
    <View style={styles.header}>
      <Pressable
        onPress={onBack}
        style={styles.back}
        accessibilityRole="button"
        accessibilityLabel="Voltar"
        hitSlop={8}
      >
        <Ionicons name="chevron-back" size={24} color={colors.text} />
        <Text style={styles.backText} numberOfLines={1}>
          {title}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = makeStyles(() => ({
  safe: { flex: 1, backgroundColor: colors.background },

  header: { paddingHorizontal: 14, paddingTop: spacing.sm, height: 48, justifyContent: 'center' },
  back: { flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start' },
  backText: { color: colors.text, fontFamily: fonts.subtitle, fontSize: 16, maxWidth: 280 },

  content: { paddingHorizontal: 18, paddingTop: spacing.md, paddingBottom: spacing.xl },

  hero: {
    height: 180,
    borderRadius: radius.lg,
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  muscle: {
    color: colors.primary,
    fontFamily: fonts.subtitle,
    fontSize: 12,
    letterSpacing: 0.8,
    marginTop: spacing.lg,
  },
  title: { color: colors.text, fontFamily: fonts.title, fontSize: 30, marginTop: 6 },

  sectionTitle: {
    color: colors.text,
    fontFamily: fonts.title,
    fontSize: 20,
    marginTop: spacing.lg + 4,
    marginBottom: spacing.sm + 4,
  },
  body: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 16, lineHeight: 24 },

  row: { flexDirection: 'row', gap: 12 },
  statCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
  },
  statValue: { color: colors.text, fontFamily: fonts.title, fontSize: 26 },
  statLabel: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 14, marginTop: 4 },

  adaptCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
  },

  empty: {
    color: colors.textMuted,
    fontFamily: fonts.body,
    fontSize: 15,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
}));
