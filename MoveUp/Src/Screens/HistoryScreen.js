import { View, Text, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { history } from '../Data/Stats';
import { getWorkoutById } from '../Data/Workouts';
import { colors, fonts, radius, spacing, makeStyles } from '../Theme';

const MONTHS = [
  'JANEIRO', 'FEVEREIRO', 'MARÇO', 'ABRIL', 'MAIO', 'JUNHO',
  'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO',
];

export default function HistoryScreen({ navigation }) {
  const now = new Date();
  const monthLabel = `${MONTHS[now.getMonth()]} ${now.getFullYear()}`;
  const count = history.length;

  const renderItem = ({ item }) => {
    const workout = getWorkoutById(item.workoutId);
    const title = workout?.title ?? 'Treino';

    return (
      <Pressable
        style={({ pressed }) => [styles.item, pressed && styles.pressed]}
        onPress={() => workout && navigation.navigate('WorkoutDetail', { id: workout.id })}
        accessibilityRole="button"
        accessibilityLabel={`Dia ${item.day}, ${title}, ${item.minutes} minutos, concluído`}
      >
        <Text style={styles.day}>{String(item.day).padStart(2, '0')}</Text>
        <View style={styles.itemInfo}>
          <Text style={styles.itemTitle}>{title}</Text>
          <Text style={styles.itemMeta}>{item.minutes} min</Text>
        </View>
        <Ionicons name="checkmark" size={26} color={colors.success} />
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        ListHeaderComponent={
          <View>
            <Text style={styles.title}>Histórico</Text>
            <View style={styles.summary}>
              <Text style={styles.summaryLabel}>{monthLabel}</Text>
              <Text style={styles.summaryValue}>
                {count} {count === 1 ? 'treino concluído' : 'treinos concluídos'}
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>Você ainda não concluiu treinos neste mês.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = makeStyles(() => ({
  safe: { flex: 1, backgroundColor: colors.background },
  list: { paddingHorizontal: 18, paddingBottom: spacing.xl },
  pressed: { opacity: 0.8 },

  title: { color: colors.text, fontFamily: fonts.title, fontSize: 30, marginTop: spacing.lg },

  summary: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  summaryLabel: {
    color: colors.textMuted,
    fontFamily: fonts.subtitle,
    fontSize: 12,
    letterSpacing: 0.5,
  },
  summaryValue: { color: colors.text, fontFamily: fonts.title, fontSize: 22, marginTop: 6 },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    gap: spacing.md,
  },
  day: {
    color: colors.primary,
    fontFamily: fonts.title,
    fontSize: 26,
    width: 40,
  },
  itemInfo: { flex: 1 },
  itemTitle: { color: colors.text, fontFamily: fonts.title, fontSize: 17 },
  itemMeta: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 14, marginTop: 4 },

  empty: {
    color: colors.textMuted,
    fontFamily: fonts.body,
    fontSize: 15,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
}));
