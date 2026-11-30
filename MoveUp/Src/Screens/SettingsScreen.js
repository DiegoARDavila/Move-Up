import { View, Text, ScrollView, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../Components/ScreenHeader';
import MenuRow from '../Components/MenuRow';
import comingSoon from '../Utils/ComingSoon';
import { colors, fonts, spacing } from '../Theme';

export default function SettingsScreen({ navigation }) {
  // Só navegação por enquanto: o logout real fica para depois
  const handleLogout = () => {
    Alert.alert('Sair da conta?', 'Você precisará entrar novamente para continuar.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: () => navigation.reset({ index: 0, routes: [{ name: 'Login' }] }),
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

const styles = StyleSheet.create({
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
});
