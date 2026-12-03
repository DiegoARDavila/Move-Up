import { useState } from 'react';
import { View, Text, FlatList, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { workouts, categories as filters } from '../Data/Workouts';
import { colors, fonts, radius, spacing, makeStyles } from '../Theme';

export default function WorkoutsScreen({ navigation }) {
  const [filter, setFilter] = useState('Todos');

  const data = filter === 'Todos' ? workouts : workouts.filter((w) => w.category === filter);

  const renderItem = ({ item }) => (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => navigation.navigate('WorkoutDetail', { id: item.id })}
      accessibilityRole="button"
      accessibilityLabel={`${item.title}, ${item.minutes} minutos, ${item.level}, ${item.exerciseCount} exercícios`}
    >
      <View style={styles.iconBox}>
        <Ionicons name="trending-up" size={22} color={colors.text} />
      </View>
      <View style={styles.info}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardMeta}>
          {item.minutes} min • {item.level}
        </Text>
        <Text style={styles.cardCount}>{item.exerciseCount} exercícios</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
        ListHeaderComponent={
          <View>
            <View style={styles.topBar}>
              <Pressable
                onPress={() => navigation.navigate('Search')}
                accessibilityRole="button"
                accessibilityLabel="Buscar treinos"
                hitSlop={8}
              >
                <Ionicons name="search-outline" size={26} color={colors.text} />
              </Pressable>
            </View>

            <Text style={styles.title}>Treinos</Text>
            <Text style={styles.subtitle}>Encontre um treino que combine com você.</Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chips}
            >
              {filters.map((f) => {
                const active = f === filter;
                return (
                  <Pressable
                    key={f}
                    onPress={() => setFilter(f)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    style={[styles.chip, active && styles.chipActive]}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>{f}</Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhum treino nessa categoria ainda.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = makeStyles(() => ({
  safe: { flex: 1, backgroundColor: colors.background },
  list: { paddingHorizontal: 18, paddingBottom: spacing.xl },
  pressed: { opacity: 0.8 },

  topBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    height: 44,
    marginTop: spacing.sm,
  },
  title: { color: colors.text, fontFamily: fonts.title, fontSize: 30, marginTop: spacing.sm },
  subtitle: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 16, marginTop: 4 },

  chips: { gap: 10, paddingVertical: spacing.lg },
  chip: {
    paddingHorizontal: 18,
    height: 40,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#1C1C1C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { color: colors.textMuted, fontFamily: fonts.subtitle, fontSize: 14 },
  chipTextActive: { color: colors.text },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.md,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: { flex: 1 },
  cardTitle: { color: colors.text, fontFamily: fonts.title, fontSize: 18 },
  cardMeta: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 14, marginTop: 4 },
  cardCount: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 14, marginTop: 2 },

  empty: {
    color: colors.textMuted,
    fontFamily: fonts.body,
    fontSize: 15,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
}));
