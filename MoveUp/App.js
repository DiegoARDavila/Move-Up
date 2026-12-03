import { useCallback } from 'react';
import { View } from 'react-native';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts, Montserrat_600SemiBold, Montserrat_700Bold } from '@expo-google-fonts/montserrat';
import { Inter_400Regular, Inter_500Medium } from '@expo-google-fonts/inter';
import RootNavigator from './Src/Navigation/RootNavigator';
import { AuthProvider, useAuth } from './Src/Context/AuthContext';
import { ProfileProvider } from './Src/Context/ProfileContext';
import { colors } from './Src/Theme';

SplashScreen.preventAutoHideAsync();

const navTheme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: colors.background, card: colors.background, primary: colors.primary, border: colors.border },
};

function AppContent() {
  const [loaded] = useFonts({ Montserrat_600SemiBold, Montserrat_700Bold, Inter_400Regular, Inter_500Medium });
  const { loading: authLoading } = useAuth();
  const ready = loaded && !authLoading;

  const onLayout = useCallback(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;

  return (
    <View style={{ flex: 1 }} onLayout={onLayout}>
      <NavigationContainer theme={navTheme}>
        <StatusBar style="light" />
        <RootNavigator />
      </NavigationContainer>
    </View>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ProfileProvider>
        <AppContent />
      </ProfileProvider>
    </AuthProvider>
  );
}