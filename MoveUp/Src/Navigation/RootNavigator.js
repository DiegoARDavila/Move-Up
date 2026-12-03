import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../Context/AuthContext';
import { useAccessibility } from '../Context/AccessibilityContext';
import TabNavigator from './TabNavigator';
import IntroScreen from '../Screens/IntroScreens';
import ObjectiveScreen from '../Screens/ObjectiveScreen';
import WelcomeScreen from '../Screens/WelcomeScreen';
import LoginScreen from '../Screens/LoginScreen';
import SignupScreen from '../Screens/SignupScreen';
import WorkoutDetailScreen from '../Screens/WorkoutDetailScreen';
import WorkoutSessionScreen from '../Screens/WorkoutSessionScreen';
import WorkoutCompleteScreen from '../Screens/WorkoutCompleteScreen';
import SearchScreen from '../Screens/SearchScreen';
import ExerciseDetailScreen from '../Screens/ExerciseDetailScreen';
import NotificationsScreen from '../Screens/NotificationsScreen';
import ProfileScreen from '../Screens/ProfileScreen';
import SettingsScreen from '../Screens/SettingsScreen';
import AccessibilityScreen from '../Screens/AccessibilityScreen';
import PrivacyScreen from '../Screens/PrivacyScreen';
import LevelScreen from '../Screens/LevelScreen';
import FrequencyScreen from '../Screens/FrequencyScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { user } = useAuth();
  const { reduceMotion } = useAccessibility();

  return (
    <Stack.Navigator initialRouteName={user ? 'Main' : 'Intro'} screenOptions={{ headerShown: false, animation: reduceMotion ? 'none' : 'default' }}>
      {/* Onboarding e autenticação */}
      <Stack.Screen name="Intro" component={IntroScreen} />
      <Stack.Screen name="Objective" component={ObjectiveScreen} />
      <Stack.Screen name="Level" component={LevelScreen} />
      <Stack.Screen name="Frequency" component={FrequencyScreen} />
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />

      {/* App principal */}
      <Stack.Screen name="Main" component={TabNavigator} />
      <Stack.Screen name="WorkoutDetail" component={WorkoutDetailScreen} />
      <Stack.Screen name="WorkoutSession" component={WorkoutSessionScreen} options={{ presentation: 'fullScreenModal' }} />
      <Stack.Screen name="WorkoutComplete" component={WorkoutCompleteScreen} options={{ gestureEnabled: false }} />
      <Stack.Screen name="Search" component={SearchScreen} />
      <Stack.Screen name="ExerciseDetail" component={ExerciseDetailScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="Accessibility" component={AccessibilityScreen} />
      <Stack.Screen name="Privacy" component={PrivacyScreen} />
    </Stack.Navigator>
  );
}