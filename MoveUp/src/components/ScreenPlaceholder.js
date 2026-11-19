import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts } from '../theme';

export default function ScreenPlaceholder({ title }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' },
  title: { color: colors.text, fontFamily: fonts.title, fontSize: 24 },
});