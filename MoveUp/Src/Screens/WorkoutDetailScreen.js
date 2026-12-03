import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Button from '../Components/Button';
import { getWorkoutById } from '../Data/Workouts';
import { colors, fonts, radius, spacing, makeStyles } from '../Theme';

export default function WorkoutDetailScreen({ navigation, route }) {
  const workout = getWorkoutById(route.params?.id);

  if (!workout) {
    return (
      <SafeAreaView style={styles.safe}>
        <Header title="Treino" onBack={() => navigation.goBack()} />
        <Text style={styles.empty}>Treino não encontrado.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <Header title={workout.title} onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.category}>{workout.category.toUpperCase()}</Text>
        <Text style={styles.title}>{workout.title}</Text>
        <Text style={styles.meta}>
          {workout.minutes} min • {workout.exerciseCount} exercícios
        </Text>
        <Text style={styles.muscles}>{workout.muscles}</Text>

        <Text style={styles.sectionTitle}>Exercícios</Text>
        <View style={styles.list}>
          {workout.exercises.map((ex) => (
            <Pressable
              key={ex.id}
              style={({ pressed }) => [styles.item, pressed && styles.pressed]}
              onPress={() => navigation.navigate('ExerciseDetail', { id: ex.id })}
              accessibilityRole="button"
              accessibilityLabel={`${ex.name}, ${ex.prescription}, ${ex.muscle}`}
            >
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{ex.name}</Text>
                <Text style={styles.itemPrescription}>{ex.prescription}</Text>
              </View>
              <Text style={styles.itemMuscle}>{ex.muscle}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Começar treino"
          onPress={() => navigation.navigate('WorkoutSession', { id: workout.id })}
        />
      </View>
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
  pressed: { opacity: 0.8 },

  header: { paddingHorizontal: 14, paddingTop: spacing.sm, height: 48, justifyContent: 'center' },
  back: { flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start' },
  backText: { color: colors.text, fontFamily: fonts.subtitle, fontSize: 16, maxWidth: 280 },

  content: { paddingHorizontal: 18, paddingTop: spacing.md, paddingBottom: spacing.lg },
  category: {
    color: colors.primary,
    fontFamily: fonts.subtitle,
    fontSize: 12,
    letterSpacing: 0.8,
  },
  title: { color: colors.text, fontFamily: fonts.title, fontSize: 30, marginTop: 6 },
  meta: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 16, marginTop: 8 },
  muscles: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 14, marginTop: 4 },

  sectionTitle: {
    color: colors.text,
    fontFamily: fonts.title,
    fontSize: 20,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  list: { gap: 12 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
    gap: spacing.md,
  },
  itemInfo: { flex: 1 },
  itemName: { color: colors.text, fontFamily: fonts.title, fontSize: 16 },
  itemPrescription: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 14, marginTop: 2 },
  itemMuscle: { color: colors.textMuted, fontFamily: fonts.bodyMedium, fontSize: 13 },

  footer: {
    paddingHorizontal: 18,
    paddingTop: spacing.sm + 4,
    paddingBottom: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },

  empty: {
    color: colors.textMuted,
    fontFamily: fonts.body,
    fontSize: 15,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
}));
