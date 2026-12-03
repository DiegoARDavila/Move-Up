import { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Button from '../Components/Button';
import Input from '../Components/Input';
import { useAuth, authErrorMessage } from '../Context/AuthContext';
import { useProfile } from '../Context/ProfileContext';
import { colors, fonts, makeStyles } from '../Theme';

export default function SignupScreen({ navigation }) {
  const { signUp } = useAuth();
  const { createProfile } = useProfile();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSignup = async () => {
    setError('');
    setSubmitting(true);
    try {
            const cred = await signUp(name, email, password);
      try {
        await createProfile(cred.user.uid, {
          name: name.trim(),
          email: cred.user.email,
        });
      } catch (e) {

      }
      navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
    } catch (e) {
      setError(authErrorMessage(e));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Pressable
            onPress={() => navigation.goBack()}
            style={styles.back}
            accessibilityRole="button"
            accessibilityLabel="Voltar"
            hitSlop={8}
          >
            <Ionicons name="chevron-back" size={24} color={colors.text} />
            <Text style={styles.backText}>Criar conta</Text>
          </Pressable>

          <Text style={styles.title}>Vamos começar.</Text>
          <Text style={styles.subtitle}>
            Crie seu perfil para receber treinos adaptados.
          </Text>

          <View style={styles.form}>
            <Input
              label="Nome"
              placeholder="Seu nome"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              autoComplete="name"
            />
            <Input
              label="E-mail"
              placeholder="seu@email.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
            <Input
              label="Senha"
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
            />
          </View>

          <View style={styles.actions}>
            {!!error && <Text style={styles.error}>{error}</Text>}
            <Button
              title={submitting ? 'Criando conta...' : 'Criar conta'}
              onPress={handleSignup}
              disabled={submitting || !email.trim() || !password}
            />
            <Text style={styles.terms}>Ao continuar, você concorda com os termos.</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = makeStyles(() => ({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, paddingHorizontal: 18, paddingTop: 16, paddingBottom: 24 },
  back: { flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start' },
  backText: { color: colors.text, fontFamily: fonts.subtitle, fontSize: 16 },
  title: { color: colors.text, fontFamily: fonts.title, fontSize: 30, marginTop: 32 },
  subtitle: {
    color: colors.textMuted,
    fontFamily: fonts.body,
    fontSize: 16,
    marginTop: 6,
  },
  form: { marginTop: 32 },
  actions: { marginTop: 16, gap: 16 },
  error: { color: '#FF6B6B', fontFamily: fonts.body, fontSize: 14 },
  terms: {
    color: colors.textMuted,
    fontFamily: fonts.body,
    fontSize: 13,
    textAlign: 'center',
  },
}));
