import { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../Components/Button';
import Input from '../Components/Input';
import { useAuth, authErrorMessage } from '../Context/AuthContext';
import { colors, fonts } from '../Theme';

export default function LoginScreen({ navigation }) {
  const { signIn, resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async () => {
    setError('');
    setSubmitting(true);
    try {
      await signIn(email, password);
      navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
    } catch (e) {
      setError(authErrorMessage(e));
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgot = async () => {
    if (!email.trim()) {
      setError('Digite seu e-mail acima para receber o link de redefinição.');
      return;
    }
    setError('');
    try {
      await resetPassword(email);
      Alert.alert('Verifique seu e-mail', 'Enviamos um link para redefinir sua senha.');
    } catch (e) {
      setError(authErrorMessage(e));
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
          <Text style={styles.title}>Bem-vindo de volta</Text>
          <Text style={styles.subtitle}>Entre para continuar seu treino.</Text>

          <View style={styles.form}>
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

            {!!error && <Text style={styles.error}>{error}</Text>}

            <Pressable
              onPress={handleForgot}
              style={styles.forgot}
              accessibilityRole="button"
              hitSlop={8}
            >
              <Text style={styles.forgotText}>Esqueci minha senha</Text>
            </Pressable>
          </View>

          <View style={styles.actions}>
            <Button
              title={submitting ? 'Entrando...' : 'Entrar'}
              onPress={handleLogin}
              disabled={submitting || !email.trim() || !password}
            />

            <View style={styles.divider}>
              <View style={styles.line} />
              <Text style={styles.dividerText}>ou</Text>
              <View style={styles.line} />
            </View>

            <Button
              title="Criar conta"
              variant="outline"
              onPress={() => navigation.navigate('Signup')}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, paddingHorizontal: 18, paddingTop: 48, paddingBottom: 24 },
  title: { color: colors.text, fontFamily: fonts.title, fontSize: 30 },
  subtitle: {
    color: colors.textMuted,
    fontFamily: fonts.body,
    fontSize: 16,
    marginTop: 6,
  },
  form: { marginTop: 36 },
  error: { color: '#FF6B6B', fontFamily: fonts.body, fontSize: 14, marginBottom: 12 },
  forgot: { alignSelf: 'flex-end', marginTop: -4 },
  forgotText: { color: colors.primary, fontFamily: fonts.bodyMedium, fontSize: 14 },
  actions: { marginTop: 32, gap: 16 },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
  dividerText: { color: colors.textMuted, fontFamily: fonts.body, fontSize: 14 },
});