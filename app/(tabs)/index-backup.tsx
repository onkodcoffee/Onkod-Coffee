import { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
};

const branches = [
  { id: 1, name: 'Zobe' },
  { id: 2, name: 'Dhusamareb' },
  { id: 3, name: 'Ceelasha Biyaha' },
];

const products: Product[] = [
  { id: 1, name: 'Americano', category: 'Coffee', price: 2, image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400' },
  { id: 2, name: 'Caffe Latte', category: 'Coffee', price: 3, image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=400' },
  { id: 3, name: 'Cappuccino', category: 'Coffee', price: 2.5, image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400' },
  { id: 4, name: 'Milk Tea', category: 'Tea', price: 2, image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400' },
  { id: 5, name: 'Croissant', category: 'Food', price: 2, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400' },
  { id: 6, name: 'Cake Slice', category: 'Food', price: 2.5, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400' },
];

export default function HomeScreen() {
  const [screen, setScreen] = useState('welcome');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [repeatEmail, setRepeatEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+252');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [userName, setUserName] = useState('Guest');
  const [isGuest, setIsGuest] = useState(true);
  const [selectedBranch, setSelectedBranch] = useState<any>(null);
  const [category, setCategory] = useState('Coffee');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<Product[]>([]);
  const [payment, setPayment] = useState('EVC Plus');
  const [orderType, setOrderType] = useState('Pickup');
  const [notifications, setNotifications] = useState([
    '☕ Welcome to Onkod Coffee Mobile App',
    '🎁 Earn 1 reward point for every $1 you spend',
  ]);

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const points = Math.floor(total);

  const filteredProducts = products.filter(
    (p) =>
      p.category === category &&
      p.name.toLowerCase().includes(search.toLowerCase())
  );

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const register = () => {
    if (!fullName || !email || !repeatEmail || !phone || !password) {
      alert('Please complete all required fields.');
      return;
    }

    if (email !== repeatEmail) {
      alert('Email and repeat email do not match.');
      return;
    }

    setUserName(fullName);
    setIsGuest(false);
    setNotifications(['✅ Verification code sent to your phone/email.', ...notifications]);
    setScreen('otp');
  };

  const verifyOtp = () => {
    if (!otp) {
      alert('Please enter the verification code.');
      return;
    }

    setNotifications(['✅ Account verified successfully.', ...notifications]);
    setScreen('branch');
  };

  const continueAsGuest = () => {
    setUserName('Guest');
    setIsGuest(true);
    setScreen('branch');
  };

  const addToCart = (item: Product) => {
    setCart([...cart, item]);
    setNotifications([`🛒 ${item.name} added to cart`, ...notifications]);
  };

  const removeItem = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  if (screen === 'welcome') {
    return (
      <View style={styles.loginPage}>
        <Text style={styles.logo}>☕</Text>
        <Text style={styles.loginTitle}>Welcome to Onkod Coffee</Text>
        <Text style={styles.loginSub}>Fresh coffee, rewards, and easy ordering.</Text>

        <Pressable style={styles.mainBtn} onPress={() => setScreen('register')}>
          <Text style={styles.mainBtnText}>Register / Login</Text>
        </Pressable>

        <Pressable style={styles.secondaryBtn} onPress={continueAsGuest}>
          <Text style={styles.secondaryText}>Continue as Guest</Text>
        </Pressable>
      </View>
    );
  }

  if (screen === 'register') {
    return (
      <ScrollView style={styles.page}>
        <Text style={styles.pageTitle}>Create Account</Text>

        <TextInput style={styles.input} placeholder="Full name *" value={fullName} onChangeText={setFullName} />
        <TextInput style={styles.input} placeholder="Email *" value={email} onChangeText={setEmail} />
        <TextInput
          style={styles.input}
          placeholder="Repeat email *"
          value={repeatEmail}
          onChangeText={setRepeatEmail}
          contextMenuHidden
        />

        <View style={styles.phoneRow}>
          <TextInput style={styles.codeInput} value={countryCode} onChangeText={setCountryCode} />
          <TextInput style={styles.phoneInput} placeholder="Phone number *" value={phone} onChangeText={setPhone} />
        </View>

        <TextInput style={styles.input} placeholder="Address (optional)" value={address} onChangeText={setAddress} />
        <TextInput style={styles.input} placeholder="Password *" value={password} onChangeText={setPassword} secureTextEntry />

        <Pressable style={styles.mainBtn} onPress={register}>
          <Text style={styles.mainBtnText}>Send Verification Code</Text>
        </Pressable>

        <Pressable style={styles.secondaryBtn} onPress={continueAsGuest}>
          <Text style={styles.secondaryText}>Continue as Guest</Text>
        </Pressable>
      </ScrollView>
    );
  }

  if (screen === 'otp') {
    return (
      <View style={styles.loginPage}>
        <Text style={styles.loginTitle}>Verify Account</Text>
        <Text style={styles.loginSub}>Enter the code sent to your phone/email.</Text>

        <TextInput style={styles.input} placeholder="Enter OTP code" value={otp} onChangeText={setOtp} />

        <Pressable style={styles.mainBtn} onPress={verifyOtp}>
          <Text style={styles.mainBtnText}>Verify & Continue</Text>
        </Pressable>
      </View>
    );
  }

  if (screen === 'branch') {
    return (
      <View style={styles.page}>
        <Text style={styles.pageTitle}>Choose Branch</Text>
        <Text style={styles.muted}>Please select your branch before ordering.</Text>

        {branches.map((b) => (
          <Pressable
            key={b.id}
            style={selectedBranch?.id === b.id ? styles.branchActive : styles.branchCard}
            onPress={() => setSelectedBranch(b)}
          >
            <Text style={styles.branchTitle}>{b.name}</Text>
            <Text style={styles.branchSub}>Onkod Coffee branch</Text>
          </Pressable>
        ))}

        <Pressable
          style={styles.mainBtn}
          onPress={() => {
            if (!selectedBranch) {
              alert('Please select a branch first.');
              return;
            }
            setScreen('home');
          }}
        >
          <Text style={styles.mainBtnText}>Start Ordering</Text>
        </Pressable>
      </View>
    );
  }

  if (screen === 'explore') {
    return (
      <View style={styles.page}>
        <ScrollView>
          <Text style={styles.pageTitle}>Explore</Text>
          <TextInput style={styles.search} placeholder="Search drinks or food..." value={search} onChangeText={setSearch} />

          {products
            .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
            .map((item) => (
              <Pressable key={item.id} style={styles.listItem} onPress={() => addToCart(item)}>
                <Image source={{ uri: item.image }} style={styles.listImage} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.listName}>{item.name}</Text>
                  <Text style={styles.listSub}>{item.category}</Text>
                </View>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>
              </Pressable>
            ))}
        </ScrollView>
        <BottomNav setScreen={setScreen} />
      </View>
    );
  }

  if (screen === 'rewards') {
    return (
      <View style={styles.page}>
        <Text style={styles.pageTitle}>Rewards</Text>
        <View style={styles.rewardCard}>
          <Text style={styles.rewardBig}>{points} ⭐</Text>
          <Text style={styles.rewardText}>Reward strategy:</Text>
          <Text style={styles.rewardText}>• 1 point for every $1 spent</Text>
          <Text style={styles.rewardText}>• 50 points = free coffee reward</Text>
          <Text style={styles.rewardText}>• Guest users must register to save rewards</Text>
        </View>
        <BottomNav setScreen={setScreen} />
      </View>
    );
  }

  if (screen === 'notifications') {
    return (
      <View style={styles.page}>
        <Text style={styles.pageTitle}>Notifications</Text>
        {notifications.map((n, i) => (
          <View key={i} style={styles.notificationCard}>
            <Text style={styles.notificationText}>{n}</Text>
          </View>
        ))}
        <BottomNav setScreen={setScreen} />
      </View>
    );
  }

  if (screen === 'profile') {
    return (
      <View style={styles.page}>
        <Text style={styles.pageTitle}>Profile</Text>
        <View style={styles.profileCard}>
          <Text style={styles.profileName}>Hello {userName}</Text>
          <Text style={styles.muted}>
            {isGuest ? 'Guest account — please register to save rewards.' : 'Registered customer'}
          </Text>
          {!isGuest && <Text style={styles.muted}>{email}</Text>}
          {!isGuest && <Text style={styles.muted}>{countryCode} {phone}</Text>}
        </View>

        <Pressable style={styles.mainBtn} onPress={() => setScreen('register')}>
          <Text style={styles.mainBtnText}>{isGuest ? 'Register Now' : 'Update Account'}</Text>
        </Pressable>

        <BottomNav setScreen={setScreen} />
      </View>
    );
  }

  if (screen === 'cart') {
    return (
      <View style={styles.page}>
        <Text style={styles.pageTitle}>Cart</Text>
        <ScrollView>
          {cart.length === 0 && <Text style={styles.muted}>Your cart is empty.</Text>}
          {cart.map((item, index) => (
            <View style={styles.cartItem} key={index}>
              <Text style={styles.cartName}>{item.name}</Text>
              <Text style={styles.price}>${item.price.toFixed(2)}</Text>
              <Pressable onPress={() => removeItem(index)}>
                <Text style={styles.remove}>Remove</Text>
              </Pressable>
            </View>
          ))}
        </ScrollView>

        <View style={styles.checkoutBar}>
          <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>
          <Pressable style={styles.mainBtn} onPress={() => setScreen('checkout')}>
            <Text style={styles.mainBtnText}>Checkout</Text>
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

        {['Pickup', 'Dine-in', 'Delivery'].map((t) => (
          <Pressable key={t} style={orderType === t ? styles.optionActive : styles.option} onPress={() => setOrderType(t)}>
            <Text style={styles.optionText}>{t}</Text>
          </Pressable>
        ))}

        <Text style={styles.label}>Payment Method</Text>
        {['EVC Plus', 'E-Dahab', 'Cash'].map((p) => (
          <Pressable key={p} style={payment === p ? styles.optionActive : styles.option} onPress={() => setPayment(p)}>
            <Text style={styles.optionText}>{p}</Text>
          </Pressable>
        ))}

        <Pressable style={styles.mainBtn} onPress={() => setScreen('success')}>
          <Text style={styles.mainBtnText}>Confirm Order - ${total.toFixed(2)}</Text>
        </Pressable>

        <BottomNav setScreen={setScreen} />
      </View>
    );
  }

  if (screen === 'success') {
    return (
      <View style={styles.loginPage}>
        <Text style={styles.logo}>✅</Text>
        <Text style={styles.loginTitle}>Order Confirmed</Text>
        <Text style={styles.loginSub}>Your order is pending confirmation.</Text>

        <Pressable
          style={styles.mainBtn}
          onPress={() => {
            setCart([]);
            setNotifications(['✅ Your order has been placed successfully.', ...notifications]);
            setScreen('home');
          }}
        >
          <Text style={styles.mainBtnText}>Back Home</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.page}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.greeting}>{getGreeting()}!</Text>
          <Text style={styles.name}>Hello {userName}, welcome to Onkod Coffee</Text>
          <View style={styles.headerActions}>
            <Pressable onPress={() => setScreen('explore')}><Text style={styles.headerIcon}>🔍</Text></Pressable>
            <Pressable onPress={() => setScreen('notifications')}><Text style={styles.headerIcon}>🔔</Text></Pressable>
          </View>
        </View>

        <View style={styles.rewardCard}>
          <Text style={styles.rewardBig}>{points} ⭐</Text>
          <Text style={styles.rewardText}>Earn 1 point for every $1 spent</Text>
          <Pressable onPress={() => setScreen('rewards')}>
            <Text style={styles.link}>Rewards options ▾</Text>
          </Pressable>
        </View>

        <Pressable style={styles.storeBox} onPress={() => setScreen('branch')}>
          <View>
            <Text style={styles.storeTitle}>Onkod Coffee - {selectedBranch?.name}</Text>
            <Text style={styles.storeSub}>Tap to change branch</Text>
          </View>
          <Text style={styles.change}>Change</Text>
        </Pressable>

        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>DRINK & FOOD</Text>
          <Pressable onPress={() => setScreen('explore')}>
            <Text style={styles.viewAll}>View all 🔍</Text>
          </Pressable>
        </View>

        <TextInput style={styles.search} placeholder="Search menu..." value={search} onChangeText={setSearch} />

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {['Coffee', 'Tea', 'Food'].map((c) => (
            <Pressable key={c} style={category === c ? styles.chipActive : styles.chip} onPress={() => setCategory(c)}>
              <Text style={category === c ? styles.chipTextActive : styles.chipText}>{c}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.grid}>
          {filteredProducts.map((item) => (
            <View style={styles.product} key={item.id}>
              <Image source={{ uri: item.image }} style={styles.productImage} />
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.price}>${item.price.toFixed(2)}</Text>
              <Pressable style={styles.addBtn} onPress={() => addToCart(item)}>
                <Text style={styles.addText}>Add</Text>
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>

      {cart.length > 0 && (
        <Pressable style={styles.floatCart} onPress={() => setScreen('cart')}>
          <Text style={styles.floatText}>${total.toFixed(2)} 🛒 {cart.length}</Text>
        </Pressable>
      )}

      <BottomNav setScreen={setScreen} />
    </View>
  );
}

function BottomNav({ setScreen }: any) {
  return (
    <View style={styles.bottomNav}>
      <Pressable onPress={() => setScreen('home')}><Text style={styles.navItem}>🏠{'\n'}Home</Text></Pressable>
      <Pressable onPress={() => setScreen('rewards')}><Text style={styles.navItem}>🎁{'\n'}Rewards</Text></Pressable>
      <Pressable onPress={() => setScreen('explore')}><Text style={styles.navItem}>☕{'\n'}Order</Text></Pressable>
      <Pressable onPress={() => setScreen('cart')}><Text style={styles.navItem}>🛒{'\n'}Cart</Text></Pressable>
      <Pressable onPress={() => setScreen('profile')}><Text style={styles.navItem}>👤{'\n'}Profile</Text></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F7F4EF', paddingBottom: 80 },
  loginPage: { flex: 1, backgroundColor: '#F7F4EF', justifyContent: 'center', padding: 28 },
  logo: { fontSize: 60, textAlign: 'center', marginBottom: 15 },
  loginTitle: { fontSize: 32, fontWeight: 'bold', color: '#C8102E', textAlign: 'center' },
  loginSub: { fontSize: 16, color: '#555', textAlign: 'center', marginBottom: 25 },
  input: { backgroundColor: '#fff', padding: 16, borderRadius: 14, margin: 18 },
  mainBtn: { backgroundColor: '#C8102E', padding: 16, borderRadius: 15, alignItems: 'center', margin: 18 },
  mainBtnText: { color: '#fff', fontWeight: 'bold' },
  secondaryBtn: { padding: 16, alignItems: 'center' },
  secondaryText: { color: '#C8102E', fontWeight: 'bold' },
  phoneRow: { flexDirection: 'row', marginHorizontal: 18 },
  codeInput: { backgroundColor: '#fff', padding: 16, borderRadius: 14, width: 85, marginRight: 8 },
  phoneInput: { backgroundColor: '#fff', padding: 16, borderRadius: 14, flex: 1 },

  header: { backgroundColor: '#C8102E', padding: 28, paddingTop: 45, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  greeting: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  name: { color: '#fff', fontSize: 24, marginTop: 8 },
  headerActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 20 },
  headerIcon: { fontSize: 28 },

  rewardCard: { backgroundColor: '#fff', margin: 18, padding: 22, borderRadius: 18 },
  rewardBig: { fontSize: 34, fontWeight: 'bold' },
  rewardText: { color: '#666', marginTop: 5 },
  link: { color: '#C8102E', fontWeight: 'bold', marginTop: 10 },

  storeBox: { backgroundColor: '#FFF1D8', marginHorizontal: 18, padding: 20, borderRadius: 12, flexDirection: 'row', justifyContent: 'space-between' },
  storeTitle: { fontSize: 18, fontWeight: 'bold' },
  storeSub: { color: '#555', marginTop: 4 },
  change: { color: '#D97706', fontWeight: 'bold', marginTop: 10 },

  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', margin: 18, alignItems: 'center' },
  sectionTitle: { fontSize: 24, fontWeight: 'bold' },
  viewAll: { color: '#C8102E', fontWeight: 'bold' },

  search: { backgroundColor: '#fff', margin: 18, padding: 15, borderRadius: 14 },
  chip: { backgroundColor: '#EDEDED', paddingHorizontal: 25, paddingVertical: 10, borderRadius: 25, marginLeft: 18 },
  chipActive: { backgroundColor: '#C8102E', paddingHorizontal: 25, paddingVertical: 10, borderRadius: 25, marginLeft: 18 },
  chipText: { color: '#111', fontWeight: '600' },
  chipTextActive: { color: '#fff', fontWeight: 'bold' },

  grid: { flexDirection: 'row', flexWrap: 'wrap', padding: 14, justifyContent: 'space-between' },
  product: { width: '48%', backgroundColor: '#fff', borderRadius: 16, padding: 12, marginBottom: 16 },
  productImage: { width: '100%', height: 130, borderRadius: 14 },
  productName: { fontSize: 18, fontWeight: 'bold', marginTop: 10 },
  price: { color: '#C8102E', fontWeight: 'bold', marginTop: 4 },
  addBtn: { backgroundColor: '#C8102E', padding: 10, borderRadius: 12, marginTop: 10, alignItems: 'center' },
  addText: { color: '#fff', fontWeight: 'bold' },

  floatCart: { position: 'absolute', bottom: 88, right: 18, backgroundColor: '#C8102E', padding: 16, borderRadius: 18 },
  floatText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },

  bottomNav: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 75, backgroundColor: '#fff', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', borderTopWidth: 1, borderColor: '#eee' },
  navItem: { textAlign: 'center', color: '#333', fontSize: 13 },

  pageTitle: { fontSize: 32, fontWeight: 'bold', margin: 20 },
  muted: { color: '#555', margin: 20 },
  branchCard: { backgroundColor: '#fff', margin: 18, padding: 18, borderRadius: 16 },
  branchActive: { backgroundColor: '#FFF1D8', margin: 18, padding: 18, borderRadius: 16, borderWidth: 2, borderColor: '#C8102E' },
  branchTitle: { fontSize: 18, fontWeight: 'bold' },
  branchSub: { color: '#555', marginTop: 4 },

  listItem: { backgroundColor: '#fff', marginHorizontal: 18, marginBottom: 12, padding: 12, borderRadius: 16, flexDirection: 'row', alignItems: 'center' },
  listImage: { width: 65, height: 65, borderRadius: 12, marginRight: 12 },
  listName: { fontSize: 18, fontWeight: 'bold' },
  listSub: { color: '#555' },

  notificationCard: { backgroundColor: '#fff', marginHorizontal: 18, marginBottom: 10, padding: 15, borderRadius: 14 },
  notificationText: { fontSize: 15 },
  profileCard: { backgroundColor: '#fff', margin: 18, padding: 22, borderRadius: 18 },
  profileName: { fontSize: 24, fontWeight: 'bold' },

  cartItem: { backgroundColor: '#fff', marginHorizontal: 18, marginBottom: 10, padding: 16, borderRadius: 14 },
  cartName: { fontSize: 18, fontWeight: 'bold' },
  remove: { color: '#C8102E', marginTop: 8 },
  checkoutBar: { backgroundColor: '#fff', padding: 18, borderTopWidth: 1, borderColor: '#eee' },
  total: { fontSize: 24, fontWeight: 'bold' },

  label: { margin: 18, fontSize: 18, fontWeight: 'bold' },
  option: { backgroundColor: '#fff', padding: 16, marginHorizontal: 18, marginBottom: 10, borderRadius: 14 },
  optionActive: { backgroundColor: '#C8102E', padding: 16, marginHorizontal: 18, marginBottom: 10, borderRadius: 14 },
  optionText: { color: '#111', fontWeight: 'bold' },
});