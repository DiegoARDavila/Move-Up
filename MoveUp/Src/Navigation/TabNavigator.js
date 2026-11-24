import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts } from '../Theme';
import HomeScreen from '../Screens/HomeScreen';
import WorkoutsScreen from '../Screens/WorkoutsScreen';
import HistoryScreen from '../Screens/HistoryScreen';
import ProgressScreen from '../Screens/ProgressScreen';

const Tab = createBottomTabNavigator();

const icons = {
  Home: 'home-outline',
  Workouts: 'barbell-outline',
  History: 'time-outline',
  Progress: 'bar-chart-outline',
};

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.inactive,
        tabBarStyle: { backgroundColor: colors.background, borderTopColor: colors.border, height: 64, paddingBottom: 8 },
        tabBarLabelStyle: { fontFamily: fonts.bodyMedium, fontSize: 12 },
        tabBarIcon: ({ color, size }) => <Ionicons name={icons[route.name]} size={size} color={color} />,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Início' }} />
      <Tab.Screen name="Workouts" component={WorkoutsScreen} options={{ title: 'Treinos' }} />
      <Tab.Screen name="History" component={HistoryScreen} options={{ title: 'Histórico' }} />
      <Tab.Screen name="Progress" component={ProgressScreen} options={{ title: 'Progresso' }} />
    </Tab.Navigator>
  );
}