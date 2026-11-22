import { NavigationCountainer} from '@react-navigation/native';
import AppNavigator from './Src/Navigation/AppNavigator';

export default function App(){
  return(
    <NavigationCountainer>
      <AppNavigator />
    </NavigationCountainer>
  );
}