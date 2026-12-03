import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../Components/Button';
import { colors, fonts, makeStyles } from '../Theme';

export default function WelcomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        <Text style={styles.brand}>MoveUp</Text>
        <Text style={styles.tagline}>O app se adapta a você.</Text>

        <View style={styles.highlight}>
          <Text style={styles.label}>TREINO ADAPTADO</Text>
          <Text style={styles.headline}>Seu ritmo importa.</Text>
          <Text style={styles.text}>Recomendações pensadas para seu objetivo, nível e necessidades.</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Button title="Começar agora" onPress={() => navigation.navigate('Signup')} />
      </View>
    </SafeAreaView>
  );
}

const styles = makeStyles(() => ({
  safe: { flex: 1, backgroundColor: colors.background, paddingHorizontal: 18 },
  content: { flex: 1, justifyContent: 'center' },
  brand: { color: colors.text, fontFamily: fonts.title, fontSize: 36 },
  tagline: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 18, marginTop: 6 },
  highlight: {
    backgroundColor: colors.primaryDark,
    borderRadius: 24,
    padding: 24,
    marginTop: 40,
  },
  label: { color: '#7DB8FF', fontFamily: fonts.subtitle, fontSize: 12, letterSpacing: 0.5 },
  headline: { color: colors.text, fontFamily: fonts.title, fontSize: 26, marginTop: 8 },
  text: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 16, marginTop: 8, lineHeight: 22 },
  footer: { paddingBottom: 24 },
}));
