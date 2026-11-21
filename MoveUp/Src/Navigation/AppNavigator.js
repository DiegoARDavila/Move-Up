import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import IntroScreen from '../Screens/IntroScreen';

const tab = createBottomTabNavigator();

export default function AppNavigator() {
    return (
        <Tab.Navigator>
            <Tab.Screen name="Intro" component={IntroScreen} />

        </Tab.Navigator>
    );
}