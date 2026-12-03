import { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAccessibility } from '../Context/AccessibilityContext';
import { Ionicons } from '@expo/vector-icons';
import Button from '../Components/Button';
import { getWorkoutById } from '../Data/Workouts';
import { colors, fonts, radius, spacing, makeStyles } from '../Theme';

const REST_SECONDS = 90;

// "4 × 10–12" -> { totalSets: 4, reps: '10–12', unit: 'repetições' }
function parsePrescription(prescription) {
  const [setsPart, repsPart = ''] = prescription.split('×').map((s) => s.trim());
  return {
    totalSets: parseInt(setsPart, 10) || 1,
    reps: repsPart,
    unit: /s$/.test(repsPart) ? 'segundos' : 'repetições',
  };
}

export default function WorkoutSessionScreen({ navigation, route }) {
  const workout = getWorkoutById(route.params?.id);
  const startedAt = useRef(Date.now());
  const { haptic, speak, stopSpeaking } = useAccessibility();

  const [exIndex, setExIndex] = useState(0);
  const [setNum, setSetNum] = useState(1);
  const [resting, setResting] = useState(false);
  const [seconds, setSeconds] = useState(REST_SECONDS);
  const [paused, setPaused] = useState(false);

  // Contagem regressiva do descanso
  useEffect(() => {
    if (!resting || paused) return undefined;
    const timer = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [resting, paused]);

  // Fim do descanso: avança sozinho
  useEffect(() => {
    if (resting && seconds <= 0) advance();
  }, [seconds, resting]);
 
  useEffect(() => {
    if (!workout) return;
    if (resting) {
      speak('Descanso.');
      return;
    }
    const ex = workout.exercises[exIndex];
    const p = parsePrescription(ex.prescription);
    const spoken = p.reps.replace('–', ' a ').replace(/s$/, '');
    speak(`${ex.name}. Série ${setNum} de ${p.totalSets}. ${spoken} ${p.unit}.`);
  }, [exIndex, setNum, resting]);

  // Ao sair da tela, para a narração
  useEffect(() => () => stopSpeaking(), []);

  if (!workout) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.empty}>Treino não encontrado.</Text>
      </SafeAreaView>
    );
  }

  const exercise = workout.exercises[exIndex];
  const nextExercise = workout.exercises[exIndex + 1];
  const { totalSets, reps, unit } = parsePrescription(exercise.prescription);
  const isLastSet = setNum >= totalSets;
  const isLastExercise = exIndex >= workout.exercises.length - 1;

  function advance() {
    setResting(false);
    setSeconds(REST_SECONDS);
    if (!isLastSet) {
      setSetNum((n) => n + 1);
    } else {
      setExIndex((i) => i + 1);
      setSetNum(1);
    }
  }

  function handleCompleteSet() {
    if (isLastSet && isLastExercise) {
      haptic('success');
      const elapsedSeconds = Math.round((Date.now() - startedAt.current) / 1000);
      navigation.replace('WorkoutComplete', { id: workout.id, elapsedSeconds });
      return;
    }
    haptic('medium');
    setSeconds(REST_SECONDS);
    setResting(true);
  }

  function handleClose() {
    Alert.alert('Encerrar treino?', 'Seu progresso nesta sessão não será salvo.', [
      { text: 'Continuar treinando', style: 'cancel' },
      { text: 'Encerrar', style: 'destructive', onPress: () => navigation.goBack() },
    ]);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {workout.title}
        </Text>
        <Pressable
          onPress={handleClose}
          accessibilityRole="button"
          accessibilityLabel="Encerrar treino"
          hitSlop={10}
        >
          <Ionicons name="close" size={28} color={colors.text} />
        </Pressable>
      </View>

      <View style={styles.main}>
        <Text style={styles.counter}>
          Exercício {exIndex + 1} de {workout.exercises.length}
        </Text>
        <Text style={styles.exerciseName}>{exercise.name.toUpperCase()}</Text>

        <Text style={styles.reps} accessibilityLabel={`${reps} ${unit}`}>
          {reps}
        </Text>
        <Text style={styles.unit}>{unit}</Text>

        <Text style={styles.setText}>
          Série {setNum} de {totalSets}
        </Text>
        <Text style={styles.load}>Carga sugerida: adapte ao seu conforto</Text>

        <View style={[styles.timer, resting && styles.timerActive]}>
          <Text style={styles.timerValue}>{resting ? `${Math.max(seconds, 0)}s` : `${REST_SECONDS}s`}</Text>
          <Text style={styles.timerLabel}>
            {resting ? (paused ? 'pausado' : 'descansando') : 'descanso'}
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        {nextExercise && (
          <View style={styles.nextCard}>
            <Text style={styles.nextLabel}>Próximo exercício</Text>
            <Text style={styles.nextName}>{nextExercise.name}</Text>
            <Text style={styles.nextMeta}>
              {nextExercise.prescription} • {nextExercise.muscle}
            </Text>
          </View>
        )}

        <Button
          title={resting ? 'Pular descanso' : isLastSet && isLastExercise ? 'Finalizar treino' : 'Concluir série'}
          onPress={resting ? advance : handleCompleteSet}
          disabled={paused}
        />
        <Button
          title={paused ? 'Retomar' : 'Pausar'}
          variant="outline"
          onPress={() => setPaused((p) => !p)}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = makeStyles(() => ({
  safe: { flex: 1, backgroundColor: colors.background, paddingHorizontal: 18 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 52,
    marginTop: spacing.sm,
  },
  headerTitle: { flex: 1, color: colors.text, fontFamily: fonts.title, fontSize: 20, paddingRight: 12 },

  main: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  counter: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 14 },
  exerciseName: {
    color: colors.primary,
    fontFamily: fonts.title,
    fontSize: 20,
    letterSpacing: 1,
    marginTop: 8,
    textAlign: 'center',
  },
  reps: { color: colors.text, fontFamily: fonts.title, fontSize: 76, marginTop: spacing.lg },
  unit: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 18, marginTop: -4 },
  setText: { color: colors.text, fontFamily: fonts.subtitle, fontSize: 18, marginTop: spacing.lg },
  load: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 14, marginTop: 6 },

  timer: {
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xl,
  },
  timerActive: { borderColor: colors.primary },
  timerValue: { color: colors.text, fontFamily: fonts.title, fontSize: 32 },
  timerLabel: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 13, marginTop: 2 },

  footer: { gap: 12, paddingBottom: spacing.md },
  nextCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: 4,
  },
  nextLabel: { color: colors.textMuted, fontFamily: fonts.subtitle, fontSize: 12, letterSpacing: 0.5 },
  nextName: { color: colors.text, fontFamily: fonts.title, fontSize: 17, marginTop: 4 },
  nextMeta: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 14, marginTop: 2 },

  empty: {
    color: colors.textMuted,
    fontFamily: fonts.body,
    fontSize: 15,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
}));
