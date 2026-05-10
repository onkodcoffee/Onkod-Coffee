import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CartScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛒 Your Cart</Text>

      <Text style={styles.item}>Cappuccino - $2.5</Text>
      <Text style={styles.item}>Latte - $3</Text>

      <Text style={styles.total}>Total: $5.50</Text>

      <TouchableOpacity 
        style={styles.button}
        onPress={() => router.push('/checkout')}
      >
        <Text style={styles.buttonText}>Proceed to Checkout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A', padding: 20 },
  title: { color: '#fff', fontSize: 24, marginBottom: 20 },
  item: { color: '#fff', marginBottom: 10 },
  total: { color: '#EF4444', fontSize: 18, marginTop: 20 },
  button: {
    backgroundColor: '#EF4444',
    padding: 15,
    borderRadius: 10,
    marginTop: 20
  },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' }
});