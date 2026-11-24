import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import IntroScreen from '../Screens/IntroScreens';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
    return (
        <Tab.Navigator>
            <Tab.Screen name="Intro" component={IntroScreen} />

        </Tab.Navigator>
    );
}