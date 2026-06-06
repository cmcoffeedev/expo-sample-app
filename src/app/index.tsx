import { useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native'

export default function HomeScreen() {
  const [count, setCount] = useState(0)

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Expo Sample App</Text>
      <Text style={styles.platform}>Platform.OS: {Platform.OS}</Text>
      <Text style={styles.count}>{count}</Text>
      <TouchableOpacity style={styles.button} onPress={() => setCount(c => c + 1)}>
        <Text style={styles.buttonText}>Tap me!</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.button, styles.secondary]} onPress={() => setCount(0)}>
        <Text style={[styles.buttonText, styles.secondaryText]}>Reset</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  platform: { fontSize: 13, color: '#888', fontFamily: 'monospace', marginBottom: 24 },
  count: { fontSize: 64, fontWeight: 'bold', color: '#4630EB', marginBottom: 32 },
  button: {
    backgroundColor: '#4630EB',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 12,
    minWidth: 140,
    alignItems: 'center',
  },
  secondary: { backgroundColor: '#e5e7eb' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  secondaryText: { color: '#111' },
})
