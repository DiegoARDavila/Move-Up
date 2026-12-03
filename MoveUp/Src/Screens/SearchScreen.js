import { useMemo, useState } from 'react';
import { View, Text, TextInput, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { workouts, getAllExercises } from '../Data/Workouts';
import { colors, fonts, radius, spacing, makeStyles } from '../Theme';

const suggestions = ['Peito', 'Costas', 'Mobilidade', 'Treino em casa'];

// Itens exibidos quando a busca está vazia
const recommendedIds = ['exercise:supino-reto', 'exercise:remada-curvada', 'workout:mobilidade'];

// Remove acentos e ignora maiúsculas/minúsculas
const normalize = (text) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');

  // Lista pesquisável com treinos e exercícios
  const items = useMemo(() => {
    const workoutItems = workouts.map((w) => ({
      key: `workout:${w.id}`,
      kind: 'workout',
      id: w.id,
      title: w.title,
      subtitle: `Treino • ${w.minutes} min • ${w.level}`,
      haystack: normalize([w.title, w.category, w.muscles, ...(w.tags ?? [])].join(' ')),
    }));
    const exerciseItems = getAllExercises().map((e) => ({
      key: `exercise:${e.id}`,
      kind: 'exercise',
      id: e.id,
      title: e.name,
      subtitle: `Exercício • ${e.muscle}`,
      haystack: normalize([e.name, e.muscle, e.workoutCategory, ...e.workoutTags].join(' ')),
    }));
    return [...workoutItems, ...exerciseItems];
  }, []);

  const term = normalize(query);
  const results = term
    ? items.filter((i) => i.haystack.includes(term))
    : recommendedIds.map((key) => items.find((i) => i.key === key)).filter(Boolean);

  const openItem = (item) =>
    navigation.navigate(item.kind === 'workout' ? 'WorkoutDetail' : 'ExerciseDetail', { id: item.id });

  const renderItem = ({ item }) => (
    <Pressable
      style={({ pressed }) => [styles.result, pressed && styles.pressed]}
      onPress={() => openItem(item)}
      accessibilityRole="button"
      accessibilityLabel={`${item.title}, ${item.subtitle}`}
    >
      <View style={styles.resultInfo}>
        <Text style={styles.resultTitle}>{item.title}</Text>
        <Text style={styles.resultSubtitle}>{item.subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={results}
        keyExtractor={(item) => item.key}
        renderItem={renderItem}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListHeaderComponent={
          <View>
            <Pressable
              onPress={() => navigation.goBack()}
              style={styles.back}
              accessibilityRole="button"
              accessibilityLabel="Voltar"
              hitSlop={8}
            >
              <Ionicons name="chevron-back" size={26} color={colors.text} />
              <Text style={styles.title}>Buscar</Text>
            </Pressable>

            <View style={styles.searchBox}>
              <Ionicons name="search-outline" size={20} color={colors.textMuted} />
              <TextInput
                style={styles.input}
                value={query}
                onChangeText={setQuery}
                placeholder="Buscar exercícios ou treinos"
                placeholderTextColor={colors.textMuted}
                returnKeyType="search"
                autoCorrect={false}
                accessibilityLabel="Buscar exercícios ou treinos"
              />
              {query.length > 0 && (
                <Pressable
                  onPress={() => setQuery('')}
                  hitSlop={8}
                  accessibilityRole="button"
                  accessibilityLabel="Limpar busca"
                >
                  <Ionicons name="close-circle" size={20} color={colors.textMuted} />
                </Pressable>
              )}
            </View>

            <Text style={styles.label}>Sugestões</Text>
            <View style={styles.chips}>
              {suggestions.map((s) => (
                <Pressable
                  key={s}
                  onPress={() => setQuery(s)}
                  accessibilityRole="button"
                  style={[styles.chip, normalize(s) === term && styles.chipActive]}
                >
                  <Text style={styles.chipText}>{s}</Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.sectionTitle}>{term ? 'Resultados' : 'Recomendados para você'}</Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhum resultado para “{query.trim()}”.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = makeStyles(() => ({
  safe: { flex: 1, backgroundColor: colors.background },
  list: { paddingHorizontal: 18, paddingBottom: spacing.xl },
  pressed: { opacity: 0.8 },

  back: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    marginTop: spacing.md,
  },
  title: { color: colors.text, fontFamily: fonts.title, fontSize: 30 },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#1C1C1C',
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    height: 56,
    marginTop: spacing.lg,
  },
  input: { flex: 1, color: colors.text, fontFamily: fonts.body, fontSize: 16 },

  label: {
    color: colors.textMuted,
    fontFamily: fonts.subtitle,
    fontSize: 14,
    marginTop: spacing.lg,
    marginBottom: spacing.sm + 4,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: {
    paddingHorizontal: 20,
    height: 44,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: { borderColor: colors.primary, backgroundColor: colors.primaryDark },
  chipText: { color: colors.text, fontFamily: fonts.subtitle, fontSize: 15 },

  sectionTitle: {
    color: colors.text,
    fontFamily: fonts.title,
    fontSize: 22,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },

  result: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
    gap: spacing.md,
  },
  resultInfo: { flex: 1 },
  resultTitle: { color: colors.text, fontFamily: fonts.title, fontSize: 17 },
  resultSubtitle: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 14, marginTop: 2 },

  empty: {
    color: colors.textMuted,
    fontFamily: fonts.body,
    fontSize: 15,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
}));
