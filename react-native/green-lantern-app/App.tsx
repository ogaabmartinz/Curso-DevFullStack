import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles2.titleStyle}>Hello, Gabriel!</Text>
      <Text style={{ color: 'blue', fontSize: 20, fontWeight: 'bold' }}>Olá Mundão!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles2 = StyleSheet.create({
  titleStyle: {
    fontSize: 15,
    color: 'green',
  }
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
