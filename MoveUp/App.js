import { useCallback, useRef } from 'react';
import { View } from 'react-native';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts, Montserrat_600SemiBold, Montserrat_700Bold } from '@expo-google-fonts/montserrat';
import { Inter_400Regular, Inter_500Medium } from '@expo-google-fonts/inter';
import RootNavigator from './Src/Navigation/RootNavigator';
import { AuthProvider, useAuth } from './Src/Context/AuthContext';
import { ProfileProvider } from './Src/Context/ProfileContext';
import { AccessibilityProvider, useAccessibility } from './Src/Context/AccessibilityContext';
import { colors } from './Src/Theme';

SplashScreen.preventAutoHideAsync();

// Calculado a cada renderização, porque as cores mudam com o alto contraste
const buildNavTheme = () => ({
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: colors.background, card: colors.background, primary: colors.primary, border: colors.border },
});

function AppContent() {
  const [loaded] = useFonts({ Montserrat_600SemiBold, Montserrat_700Bold, Inter_400Regular, Inter_500Medium });
  const { loading: authLoading } = useAuth();
  const { loaded: a11yLoaded, themeKey } = useAccessibility();
  const navState = useRef();
  const ready = loaded && !authLoading && a11yLoaded;

  const onLayout = useCallback(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  // Mantém a splash até as fontes, a sessão e as preferências estarem prontas
  if (!ready) return null;

  return (
    <View style={{ flex: 1 }} onLayout={onLayout}>
      {/* A key muda quando texto/contraste mudam; o initialState devolve a pessoa à mesma tela */}
      <NavigationContainer
        key={themeKey}
        theme={buildNavTheme()}
        initialState={navState.current}
        onStateChange={(state) => {
          navState.current = state;
        }}
      >
        <StatusBar style="light" />
        <RootNavigator />
      </NavigationContainer>
    </View>
  );
}

export default function App() {
  return (
    <AccessibilityProvider>
      <AuthProvider>
        <ProfileProvider>
          <AppContent />
        </ProfileProvider>
      </AuthProvider>
    </AccessibilityProvider>
  );
}