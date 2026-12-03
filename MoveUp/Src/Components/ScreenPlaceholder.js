import { View, Text } from 'react-native';
import { colors, fonts, makeStyles } from '../Theme';

export default function ScreenPlaceholder({ title }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = makeStyles(() => ({
  container: { flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' },
  title: { color: colors.text, fontFamily: fonts.title, fontSize: 24 },
}));
