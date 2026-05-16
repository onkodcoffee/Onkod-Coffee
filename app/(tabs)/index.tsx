import React, { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const branches = ['Zobe', 'Dhusamareb', 'Ceelasha Biyaha'];

const products = [
  { id: 1, name: 'Cappuccino', category: 'Coffee', price: 4, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500' },
  { id: 2, name: 'Latte', category: 'Coffee', price: 5, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500' },
  { id: 3, name: 'Espresso', category: 'Coffee', price: 3, image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=500' },
  { id: 4, name: 'Milk Tea', category: 'Tea', price: 2, image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500' },
  { id: 5, name: 'Croissant', category: 'Food', price: 2, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500' },
  { id: 6, name: 'Cake Slice', category: 'Food', price: 3, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500' },
];

export default function HomeScreen() {
  const [screen, setScreen] = useState('welcome');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [repeatEmail, setRepeatEmail] = useState('');
  const [phone, setPhone] = useState('+252 ');
  const [password, setPassword] = useState('');
  const [isGuest, setIsGuest] = useState(false);
  const [branch, setBranch] = useState('');
  const [category, setCategory] = useState('Coffee');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<any[]>([]);
  const [payment, setPayment] = useState('EVC Plus');
  const [orderType, setOrderType] = useState('Pickup');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [notifications, setNotifications] = useState([
    '☕ Welcome to Onkod Coffee Mobile App',
    '🎁 Earn 10 points for every $1 spent',
  ]);

  const name = isGuest ? 'Guest' : fullName || 'Customer';
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const points = Math.floor(total * 10);

  const filtered = useMemo(() => {
    return products.filter(
      (p) =>
        p.category === category &&
        p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [category, search]);

  const register = () => {
    const e1 = email.trim().toLowerCase();
    const e2 = repeatEmail.trim().toLowerCase();

    if (!fullName || !e1 || !e2 || !phone || !password) {
      Alert.alert('Missing information', 'Please complete all required fields.');
      return;
    }

    if (e1 !== e2) {
      Alert.alert('Email error', 'Email and repeat email do not match.');
      return;
    }

    setEmail(e1);
    setRepeatEmail(e2);
    setIsGuest(false);
    setNotifications([`✅ Welcome ${fullName}, your account is ready.`, ...notifications]);
    setScreen('branch');
  };

  const continueGuest = () => {
    setIsGuest(true);
    setFullName('');
    setScreen('branch');
  };

  const addToCart = (item: any) => {
    if (!branch) {
      Alert.alert('Choose branch', 'Please select branch before ordering.');
      setScreen('branch');
      return;
    }

    const existing = cart.find((x) => x.id === item.id);

    if (existing) {
      setCart(cart.map((x) => (x.id === item.id ? { ...x, qty: x.qty + 1 } : x)));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }

    setNotifications([`🛒 ${item.name} added to cart`, ...notifications]);
  };

  const changeQty = (id: number, amount: number) => {
    setCart(
      cart
        .map((x) => (x.id === id ? { ...x, qty: x.qty + amount } : x))
        .filter((x) => x.qty > 0)
    );
  };

  const confirmOrder = () => {
    if (cart.length === 0) {
      Alert.alert('Empty cart', 'Please add items first.');
      return;
    }
    setScreen('payment');
  };

  const finishPayment = () => {
    setNotifications([
      `✅ Order placed at ${branch}. Total: $${total.toFixed(2)}`,
      ...notifications,
    ]);
    setCart([]);
    setScreen('success');
  };

  const ProductModal = () =>
    selectedProduct ? (
      <Modal visible transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Image source={{ uri: selectedProduct.image }} style={styles.modalImage} />

            <Text style={styles.modalTitle}>{selectedProduct.name}</Text>
            <Text style={styles.modalPrice}>${selectedProduct.price}</Text>
            <Text style={styles.modalDescription}>
              Premium fresh item prepared by Onkod Coffee.
            </Text>

            <Pressable
              style={styles.mainBtn}
              onPress={() => {
                addToCart(selectedProduct);
                setSelectedProduct(null);
              }}
            >
              <Text style={styles.btnText}>Add To Cart</Text>
            </Pressable>

            <Pressable onPress={() => setSelectedProduct(null)}>
              <Text style={styles.closeText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    ) : null;

  if (screen === 'welcome') {
    return (
      <View style={styles.centerPage}>
        <Text style={styles.bigLogo}>☕</Text>
        <Text style={styles.title}>Welcome to Onkod Coffee</Text>
        <Text style={styles.subtitle}>Fast ordering, rewards, and premium coffee.</Text>

        <Pressable style={styles.mainBtn} onPress={() => setScreen('register')}>
          <Text style={styles.btnText}>Register / Login</Text>
        </Pressable>

        <Pressable style={styles.outlineBtn} onPress={continueGuest}>
          <Text style={styles.outlineText}>Continue as Guest</Text>
        </Pressable>
      </View>
    );
  }

  if (screen === 'register') {
    return (
      <ScrollView style={styles.page}>
        <Text style={styles.pageTitle}>Create Account</Text>

        <TextInput style={styles.input} placeholder="Full name *" value={fullName} onChangeText={setFullName} />
        <TextInput style={styles.input} placeholder="Email *" value={email} onChangeText={setEmail} autoCapitalize="none" />
        <TextInput style={styles.input} placeholder="Repeat email *" value={repeatEmail} onChangeText={setRepeatEmail} autoCapitalize="none" contextMenuHidden />
        <TextInput style={styles.input} placeholder="+252 phone number *" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <TextInput style={styles.input} placeholder="Password *" value={password} onChangeText={setPassword} secureTextEntry />

        <Pressable style={styles.mainBtn} onPress={register}>
          <Text style={styles.btnText}>Create Account</Text>
        </Pressable>

        <Pressable style={styles.outlineBtn} onPress={continueGuest}>
          <Text style={styles.outlineText}>Continue as Guest</Text>
        </Pressable>
      </ScrollView>
    );
  }

  if (screen === 'branch') {
    return (
      <View style={styles.page}>
        <Text style={styles.pageTitle}>Choose Branch</Text>
        <Text style={styles.muted}>Select branch before starting your order.</Text>

        {branches.map((b) => (
          <Pressable key={b} style={branch === b ? styles.branchActive : styles.branchCard} onPress={() => setBranch(b)}>
            <Text style={styles.branchTitle}>Onkod Coffee - {b}</Text>
            <Text style={styles.muted}>Tap to select this branch</Text>
          </Pressable>
        ))}

        <Pressable
          style={styles.mainBtn}
          onPress={() => {
            if (!branch) {
              Alert.alert('Branch required', 'Please choose a branch.');
              return;
            }
            setScreen('home');
          }}
        >
          <Text style={styles.btnText}>Start Ordering</Text>
        </Pressable>
      </View>
    );
  }

  if (screen === 'cart') {
    return (
      <View style={styles.page}>
        <Text style={styles.pageTitle}>Your Cart</Text>

        <ScrollView>
          {cart.length === 0 && <Text style={styles.muted}>Your cart is empty.</Text>}

          {cart.map((item) => (
            <View style={styles.cartItem} key={item.id}>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.price}>${item.price} × {item.qty}</Text>
              </View>

              <View style={styles.qtyBox}>
                <Pressable onPress={() => changeQty(item.id, -1)}>
                  <Text style={styles.qtyBtn}>−</Text>
                </Pressable>
                <Text style={styles.qty}>{item.qty}</Text>
                <Pressable onPress={() => changeQty(item.id, 1)}>
                  <Text style={styles.qtyBtn}>+</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </ScrollView>

        <View style={styles.bottomPanel}>
          <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>
          <Pressable style={styles.mainBtn} onPress={() => setScreen('checkout')}>
            <Text style={styles.btnText}>Checkout</Text>
          </Pressable>
        </View>

        <BottomNav setScreen={setScreen} />
      </View>
    );
  }

  if (screen === 'checkout') {
    return (
      <View style={styles.page}>
        <Text style={styles.pageTitle}>Checkout</Text>

        <Text style={styles.label}>Order Type</Text>
        {['Pickup', 'Dine-in', 'Delivery'].map((x) => (
          <Pressable key={x} style={orderType === x ? styles.optionActive : styles.option} onPress={() => setOrderType(x)}>
            <Text style={styles.optionText}>{x}</Text>
          </Pressable>
        ))}

        <Text style={styles.label}>Payment Method</Text>
        {['EVC Plus', 'E-Dahab', 'Cash'].map((x) => (
          <Pressable key={x} style={payment === x ? styles.optionActive : styles.option} onPress={() => setPayment(x)}>
            <Text style={styles.optionText}>{x}</Text>
          </Pressable>
        ))}

        <View style={styles.summary}>
          <Text style={styles.itemName}>Branch: {branch}</Text>
          <Text style={styles.itemName}>Total: ${total.toFixed(2)}</Text>
          <Text style={styles.itemName}>Rewards: {points} pts</Text>
        </View>

        <Pressable style={styles.mainBtn} onPress={confirmOrder}>
          <Text style={styles.btnText}>Continue to Payment</Text>
        </Pressable>

        <BottomNav setScreen={setScreen} />
      </View>
    );
  }

  if (screen === 'payment') {
    return (
      <View style={styles.page}>
        <Text style={styles.pageTitle}>Payment</Text>

        <View style={styles.summary}>
          <Text style={styles.itemName}>Method: {payment}</Text>
          <Text style={styles.itemName}>Amount: ${total.toFixed(2)}</Text>
          {payment !== 'Cash' && <Text style={styles.muted}>Payment integration will be connected later.</Text>}
        </View>

        <Pressable style={styles.mainBtn} onPress={finishPayment}>
          <Text style={styles.btnText}>{payment === 'Cash' ? 'Place Order' : 'Pay Now'}</Text>
        </Pressable>

        <BottomNav setScreen={setScreen} />
      </View>
    );
  }

  if (screen === 'rewards') {
    return (
      <View style={styles.page}>
        <Text style={styles.pageTitle}>Rewards</Text>
        <View style={styles.rewardCard}>
          <Text style={styles.rewardPoints}>{points} ⭐</Text>
          <Text style={styles.rewardText}>Earn 10 points for every $1 spent.</Text>
          <Text style={styles.rewardText}>500 points = free coffee reward.</Text>
          <Text style={styles.rewardText}>Guest users should register to save rewards.</Text>
        </View>
        <BottomNav setScreen={setScreen} />
      </View>
    );
  }

  if (screen === 'profile') {
    return (
      <View style={styles.page}>
        <Text style={styles.pageTitle}>Profile</Text>
        <View style={styles.summary}>
          <Text style={styles.itemName}>Hello {name}</Text>
          <Text style={styles.muted}>{isGuest ? 'Guest account' : email}</Text>
          <Text style={styles.muted}>Branch: {branch || 'Not selected'}</Text>
        </View>
        <Pressable style={styles.mainBtn} onPress={() => setScreen('register')}>
          <Text style={styles.btnText}>{isGuest ? 'Register Now' : 'Update Account'}</Text>
        </Pressable>
        <BottomNav setScreen={setScreen} />
      </View>
    );
  }

  if (screen === 'notifications') {
    return (
      <View style={styles.page}>
        <Text style={styles.pageTitle}>Notifications</Text>
        {notifications.map((n, i) => (
          <View style={styles.notification} key={i}>
            <Text>{n}</Text>
          </View>
        ))}
        <BottomNav setScreen={setScreen} />
      </View>
    );
  }

  if (screen === 'success') {
    return (
      <View style={styles.centerPage}>
        <Text style={styles.bigLogo}>✅</Text>
        <Text style={styles.title}>Order Confirmed</Text>
        <Text style={styles.subtitle}>Your order is pending confirmation.</Text>
        <Pressable style={styles.mainBtn} onPress={() => setScreen('home')}>
          <Text style={styles.btnText}>Back Home</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.page}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.greeting}>Hello {name}</Text>
          <Text style={styles.headerSub}>Welcome to Onkod Coffee</Text>
          <View style={styles.headerIcons}>
            <Pressable onPress={() => setScreen('notifications')}>
              <Text style={styles.icon}>🔔</Text>
            </Pressable>
            <Pressable onPress={() => setScreen('profile')}>
              <Text style={styles.icon}>👤</Text>
            </Pressable>
          </View>
        </View>

        <Pressable style={styles.branchBox} onPress={() => setScreen('branch')}>
          <Text style={styles.branchTitle}>Onkod Coffee - {branch}</Text>
          <Text style={styles.muted}>Tap to change branch</Text>
        </Pressable>

        <TextInput style={styles.search} placeholder="Search menu..." value={search} onChangeText={setSearch} />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingLeft: 18 }}>
          {['Coffee', 'Tea', 'Food'].map((c) => (
            <Pressable key={c} style={category === c ? styles.chipActive : styles.chip} onPress={() => setCategory(c)}>
              <Text style={category === c ? styles.chipTextActive : styles.chipText}>{c}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.grid}>
          {filtered.map((item) => (
            <Pressable style={styles.product} key={item.id} onPress={() => setSelectedProduct(item)}>
              <Image source={{ uri: item.image }} style={styles.productImage} />
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.price}>${item.price}</Text>
              <Pressable style={styles.addBtn} onPress={() => addToCart(item)}>
                <Text style={styles.btnText}>Add</Text>
              </Pressable>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      {cart.length > 0 && (
        <Pressable style={styles.floatingCart} onPress={() => setScreen('cart')}>
          <Text style={styles.floatingText}>🛒 {cart.length} items • ${total.toFixed(2)}</Text>
          <Text style={styles.floatingCheckout}>Checkout</Text>
        </Pressable>
      )}

      <ProductModal />
      <BottomNav setScreen={setScreen} />
    </View>
  );
}

function BottomNav({ setScreen }: any) {
  return (
    <View style={styles.nav}>
      <Pressable onPress={() => setScreen('home')}><Text style={styles.navItem}>🏠{'\n'}Home</Text></Pressable>
      <Pressable onPress={() => setScreen('rewards')}><Text style={styles.navItem}>🎁{'\n'}Rewards</Text></Pressable>
      <Pressable onPress={() => setScreen('home')}><Text style={styles.navItem}>☕{'\n'}Order</Text></Pressable>
      <Pressable onPress={() => setScreen('cart')}><Text style={styles.navItem}>🛒{'\n'}Cart</Text></Pressable>
      <Pressable onPress={() => setScreen('profile')}><Text style={styles.navItem}>👤{'\n'}Profile</Text></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F6EFE7', paddingBottom: 85 },
  centerPage: { flex: 1, backgroundColor: '#F6EFE7', justifyContent: 'center', padding: 28 },
  bigLogo: { fontSize: 64, textAlign: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#6B1400', textAlign: 'center', marginTop: 15 },
  subtitle: { textAlign: 'center', color: '#555', marginVertical: 15 },
  pageTitle: { fontSize: 30, fontWeight: 'bold', color: '#6B1400', margin: 20 },
  input: { backgroundColor: '#fff', marginHorizontal: 18, marginBottom: 12, padding: 15, borderRadius: 14 },
  mainBtn: { backgroundColor: '#6B1400', padding: 15, borderRadius: 14, alignItems: 'center', margin: 18 },
  outlineBtn: { padding: 15, alignItems: 'center' },
  outlineText: { color: '#6B1400', fontWeight: 'bold' },
  btnText: { color: '#fff', fontWeight: 'bold' },
  header: { backgroundColor: '#6B1400', padding: 28, paddingTop: 45, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  greeting: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  headerSub: { color: '#fff', marginTop: 5 },
  headerIcons: { flexDirection: 'row', justifyContent: 'flex-end', gap: 20 },
  icon: { fontSize: 28 },
  muted: { color: '#666', marginTop: 5 },
  branchBox: { backgroundColor: '#FFF1D8', margin: 18, padding: 18, borderRadius: 16 },
  branchCard: { backgroundColor: '#fff', margin: 18, padding: 18, borderRadius: 16 },
  branchActive: { backgroundColor: '#FFF1D8', margin: 18, padding: 18, borderRadius: 16, borderWidth: 2, borderColor: '#6B1400' },
  branchTitle: { fontSize: 18, fontWeight: 'bold' },
  search: { backgroundColor: '#fff', margin: 18, padding: 15, borderRadius: 14 },
  chip: { backgroundColor: '#E7E0D8', paddingHorizontal: 25, paddingVertical: 10, borderRadius: 25, marginRight: 10 },
  chipActive: { backgroundColor: '#6B1400', paddingHorizontal: 25, paddingVertical: 10, borderRadius: 25, marginRight: 10 },
  chipText: { color: '#111', fontWeight: '600' },
  chipTextActive: { color: '#fff', fontWeight: 'bold' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', padding: 14 },
  product: { width: '48%', backgroundColor: '#fff', padding: 12, borderRadius: 16, marginBottom: 16 },
  productImage: { width: '100%', height: 125, borderRadius: 14 },
  itemName: { fontSize: 17, fontWeight: 'bold', marginTop: 8 },
  price: { color: '#6B1400', fontWeight: 'bold', marginTop: 4 },
  addBtn: { backgroundColor: '#6B1400', padding: 10, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  floatingCart: { position: 'absolute', bottom: 88, left: 18, right: 18, backgroundColor: '#6B1400', padding: 16, borderRadius: 18, flexDirection: 'row', justifyContent: 'space-between' },
  floatingText: { color: '#fff', fontWeight: 'bold' },
  floatingCheckout: { color: '#FFD700', fontWeight: 'bold' },
  nav: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 75, backgroundColor: '#fff', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  navItem: { textAlign: 'center', fontSize: 12 },
  cartItem: { backgroundColor: '#fff', marginHorizontal: 18, marginBottom: 12, padding: 16, borderRadius: 16, flexDirection: 'row', alignItems: 'center' },
  qtyBox: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  qtyBtn: { backgroundColor: '#6B1400', color: '#fff', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, fontWeight: 'bold' },
  qty: { fontWeight: 'bold' },
  bottomPanel: { backgroundColor: '#fff', paddingTop: 10 },
  total: { fontSize: 24, fontWeight: 'bold', marginHorizontal: 18 },
  label: { marginHorizontal: 18, marginTop: 18, marginBottom: 8, fontWeight: 'bold', fontSize: 18 },
  option: { backgroundColor: '#fff', padding: 16, marginHorizontal: 18, marginBottom: 10, borderRadius: 14 },
  optionActive: { backgroundColor: '#6B1400', padding: 16, marginHorizontal: 18, marginBottom: 10, borderRadius: 14 },
  optionText: { fontWeight: 'bold' },
  summary: { backgroundColor: '#fff', margin: 18, padding: 18, borderRadius: 16 },
  rewardCard: { backgroundColor: '#6B1400', margin: 18, padding: 22, borderRadius: 18 },
  rewardPoints: { color: '#FFD700', fontSize: 42, fontWeight: 'bold' },
  rewardText: { color: '#fff', marginTop: 8 },
  notification: { backgroundColor: '#fff', marginHorizontal: 18, marginBottom: 10, padding: 15, borderRadius: 14 },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  modalContent: { backgroundColor: '#fff', borderRadius: 25, padding: 20 },
  modalImage: { width: '100%', height: 220, borderRadius: 20 },
  modalTitle: { fontSize: 28, fontWeight: 'bold', marginTop: 15 },
  modalPrice: { fontSize: 22, color: '#6B1400', marginTop: 8, fontWeight: 'bold' },
  modalDescription: { marginTop: 10, color: '#666', lineHeight: 22 },
  closeText: { textAlign: 'center', marginTop: 15, color: '#777', fontSize: 16 },
});