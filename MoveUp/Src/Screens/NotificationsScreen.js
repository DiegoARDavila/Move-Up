import { View, Text, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius, spacing, makeStyles } from '../Theme';

// Dados de exemplo (vindos do protótipo)
const notifications = [
  {
    id: 'n1',
    icon: 'alarm-outline',
    title: 'Hora do treino!',
    time: '17:45',
    text: 'Você agendou Força Superior para as 18h.',
  },
  {
    id: 'n2',
    icon: 'flame-outline',
    title: 'Sequência de 7 dias!',
    time: '12:00',
    text: 'Você treinou 7 dias seguidos. Continue assim!',
  },
  {
    id: 'n3',
    icon: 'trophy-outline',
    title: 'Conquista desbloqueada',
    time: '09:30',
    text: 'Você concluiu 20 treinos este mês.',
  },
  {
    id: 'n4',
    icon: 'heart-outline',
    title: 'Dica de recuperação',
    time: 'Ontem',
    text: 'Que tal um dia de mobilidade hoje?',
  },
  {
    id: 'n5',
    icon: 'sparkles-outline',
    title: 'Novo treino disponível',
    time: '3 dias atrás',
    text: 'Funcional em Casa foi adicionado.',
  },
];

export default function NotificationsScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <View
      style={styles.item}
      accessible
      accessibilityLabel={`${item.title}, ${item.time}. ${item.text}`}
    >
      <View style={styles.iconBox}>
        <Ionicons name={item.icon} size={22} color={colors.primary} />
      </View>
      <View style={styles.itemInfo}>
        <View style={styles.itemHeader}>
          <Text style={styles.itemTitle}>{item.title}</Text>
          <Text style={styles.itemTime}>{item.time}</Text>
        </View>
        <Text style={styles.itemText}>{item.text}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        ListHeaderComponent={
          <Pressable
            onPress={() => navigation.goBack()}
            style={styles.back}
            accessibilityRole="button"
            accessibilityLabel="Voltar"
            hitSlop={8}
          >
            <Ionicons name="chevron-back" size={24} color={colors.text} />
            <Text style={styles.backText}>Notificações</Text>
          </Pressable>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>Você não tem notificações.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = makeStyles(() => ({
  safe: { flex: 1, backgroundColor: colors.background },
  list: { paddingHorizontal: 18, paddingBottom: spacing.xl },

  back: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  backText: { color: colors.text, fontFamily: fonts.title, fontSize: 24 },

  item: {
    flexDirection: 'row',
    gap: spacing.md,
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemInfo: { flex: 1 },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  itemTitle: { flex: 1, color: colors.text, fontFamily: fonts.title, fontSize: 16 },
  itemTime: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 13 },
  itemText: {
    color: colors.textMuted,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
  },

  empty: {
    color: colors.textMuted,
    fontFamily: fonts.body,
    fontSize: 15,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
}));
