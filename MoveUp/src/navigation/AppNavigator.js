import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './../screens/Home';
import Cadastro from './../screens/Cadastro';
import Login from './../screens/Login';
import Progresso from './../screens/Progresso';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Início" component={HomeScreen} />
      <Tab.Screen name="Treinos" component={Cadastro}/>
      <Tab.Screen name="Histórico" component={Login} />
      <Tab.Screen name="Progresso" component={Progresso} />
    </Tab.Navigator>
  );
}