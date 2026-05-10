import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function CheckoutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>💳 Checkout</Text>

      <TextInput placeholder="Your Name" placeholderTextColor="#aaa" style={styles.input} />
      <TextInput placeholder="Phone Number" placeholderTextColor="#aaa" style={styles.input} />

      <Text style={styles.label}>Payment Method</Text>

      <TouchableOpacity style={styles.option}>
        <Text style={styles.optionText}>📱 EVC Plus</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.option}>
        <Text style={styles.optionText}>💵 Cash</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Confirm Order</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A', padding: 20 },
  title: { color: '#fff', fontSize: 24, marginBottom: 20 },
  input: {
    backgroundColor: '#1E293B',
    color: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15
  },
  label: { color: '#fff', marginBottom: 10 },
  option: {
    backgroundColor: '#1E293B',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10
  },
  optionText: { color: '#fff' },
  button: {
    backgroundColor: '#EF4444',
    padding: 15,
    borderRadius: 10,
    marginTop: 20
  },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' }
});