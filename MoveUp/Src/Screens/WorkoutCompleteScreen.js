import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Button from '../Components/Button';
import { getWorkoutById } from '../Data/Workouts';
import { colors, fonts, radius, spacing, makeStyles } from '../Theme';

// Estimativa provisória: o cálculo real de calorias fica para as funcionalidades
const KCAL_PER_MINUTE = 7.6;

export default function WorkoutCompleteScreen({ navigation, route }) {
  const workout = getWorkoutById(route.params?.id);
  // route.params.elapsedSeconds traz o tempo real da sessão, para usarmos depois

  const minutes = workout?.minutes ?? 0;
  const kcal = Math.round(minutes * KCAL_PER_MINUTE);
  const exercises = workout?.exerciseCount ?? 0;

  const stats = [
    { value: minutes, label: 'minutos' },
    { value: kcal, label: 'kcal' },
    { value: exercises, label: 'exercícios' },
  ];

  const goToMain = (screen) =>
    navigation.reset({
      index: 0,
      routes: [{ name: 'Main', params: screen ? { screen } : undefined }],
    });

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        <View style={styles.badge} accessibilityLabel="Treino concluído">
          <Ionicons name="checkmark" size={56} color={colors.success} />
        </View>

        <Text style={styles.title}>Treino concluído!</Text>
        <Text style={styles.subtitle}>Você fez um ótimo trabalho hoje.</Text>

        <View style={styles.stats}>
          {stats.map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <Button title="Ver meu progresso" onPress={() => goToMain('Progress')} />
        <Button title="Voltar ao início" variant="outline" onPress={() => goToMain()} />
      </View>
    </SafeAreaView>
  );
}

const styles = makeStyles(() => ({
  safe: { flex: 1, backgroundColor: colors.background, paddingHorizontal: 18 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center' },

  badge: {
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 2,
    borderColor: colors.success,
    backgroundColor: 'rgba(34, 197, 94, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: colors.text, fontFamily: fonts.title, fontSize: 30, marginTop: spacing.lg },
  subtitle: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 17, marginTop: 8 },

  stats: { flexDirection: 'row', gap: 12, marginTop: spacing.xl },
  statCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
  },
  statValue: { color: colors.text, fontFamily: fonts.title, fontSize: 30 },
  statLabel: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 14, marginTop: 4 },

  footer: { gap: 12, paddingBottom: spacing.md },
}));
