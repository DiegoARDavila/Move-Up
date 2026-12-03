import { View, Text, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../Components/ScreenHeader';
import MenuRow from '../Components/MenuRow';
import comingSoon from '../Utils/ComingSoon';
import { useAuth } from '../Context/AuthContext';
import { colors, fonts, spacing, makeStyles } from '../Theme';

export default function SettingsScreen({ navigation }) {
  const { signOut } = useAuth();

  const handleLogout = () => {
    Alert.alert('Sair da conta?', 'Você precisará entrar novamente para continuar.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: async () => {
          await signOut();
          navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ScreenHeader title="Configurações" onBack={() => navigation.goBack()} />

        <Text style={styles.section}>Preferências</Text>
        <View style={styles.group}>
          <MenuRow label="Acessibilidade" onPress={() => navigation.navigate('Accessibility')} />
          <MenuRow label="Privacidade e dados" onPress={() => navigation.navigate('Privacy')} />
          <MenuRow label="Alterar senha" onPress={comingSoon} />
        </View>

        <Text style={styles.section}>Conta</Text>
        <View style={styles.group}>
          <MenuRow label="Sair da conta" danger showChevron={false} onPress={handleLogout} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = makeStyles(() => ({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 18, paddingBottom: spacing.xl },
  section: {
    color: colors.textMuted,
    fontFamily: fonts.subtitle,
    fontSize: 14,
    marginTop: spacing.md,
    marginBottom: spacing.sm + 4,
  },
  group: { gap: 12 },
}));
