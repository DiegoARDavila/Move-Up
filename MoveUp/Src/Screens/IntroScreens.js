import { useState } from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Button from '../Components/Button';
import { colors, fonts, makeStyles } from '../Theme';

const slides = [
  {
    title: 'Treino feito\npara você',
    text: 'Cada pessoa tem um corpo e um ritmo único. O MoveUp adapta cada treino ao seu nível, objetivo e condição física.',
  },
  {
    title: 'Acompanhe sua\nevolução',
    text: 'Veja sua consistência e seu progresso semana a semana, sem comparações.',
  },
  {
    title: 'Treine no\nseu ritmo',
    text: 'Registre seus treinos, descanse quando precisar e continue no seu tempo.',
  },
];

export default function IntroScreen({ navigation }) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const isLast = index === slides.length - 1;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        {/* Troque pelo logo real em assets quando tiver o arquivo */}
        <View style={styles.logo}>
          <Ionicons name="trending-up" size={84} color={colors.primary} />
        </View>
        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.text}>{slide.text}</Text>
        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <Button
          title="Continuar"
          onPress={() => (isLast ? navigation.navigate('Objective') : setIndex(index + 1))}
        />
        <Button title="Pular" variant="outline" onPress={() => navigation.navigate('Login')} />
      </View>
    </SafeAreaView>
  );
}

const styles = makeStyles(() => ({
  safe: { flex: 1, backgroundColor: colors.background, paddingHorizontal: 18 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logo: {
    width: 142,
    height: 142,
    borderRadius: 40,
    backgroundColor: '#E8E8E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: colors.text, fontFamily: fonts.title, fontSize: 32, textAlign: 'center', marginTop: 40 },
  text: {
    color: colors.textMuted,
    fontFamily: fonts.body,
    fontSize: 17,
    textAlign: 'center',
    marginTop: 24,
    paddingHorizontal: 12,
    lineHeight: 24,
  },
  dots: { flexDirection: 'row', gap: 8, marginTop: 36 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.border },
  dotActive: { width: 36, backgroundColor: colors.primary },
  footer: { gap: 12, paddingBottom: 24 },
}));
