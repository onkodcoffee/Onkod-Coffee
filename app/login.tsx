import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Login() {
  const router = useRouter();
  const [phone, setPhone] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Onkod Coffee ☕</Text>

      <TextInput
        placeholder="Enter phone number"
        placeholderTextColor="#94A3B8"
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
      />

      <Pressable style={styles.button} onPress={() => router.push('/')}>
        <Text style={styles.buttonText}>Start Ordering</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A', padding: 20, justifyContent: 'center' },
  title: { color: '#EF4444', fontSize: 28, marginBottom: 20 },
  input: { backgroundColor: '#1E293B', color: '#fff', padding: 15, borderRadius: 10 },
  button: { backgroundColor: '#EF4444', padding: 15, marginTop: 20, borderRadius: 10 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
});