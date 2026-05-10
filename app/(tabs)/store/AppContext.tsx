import React, { createContext, useState } from 'react';

export const AppContext = createContext<any>(null);

export const AppProvider = ({ children }: any) => {
  const [user, setUser] = useState('Guest');
  const [cart, setCart] = useState<any[]>([]);
  const [branch, setBranch] = useState({
    name: 'Onkod Coffee - Main Branch',
    area: 'Dhusamareb / Mogadishu',
  });
  const [notifications, setNotifications] = useState([
    '☕ Welcome to Onkod Coffee',
  ]);

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const points = Math.floor(total); // 1$ = 1 point

  const addToCart = (item: any) => {
    setCart([...cart, item]);
    setNotifications([
      `🛒 ${item.name} added to cart`,
      ...notifications,
    ]);
  };

  const removeFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const login = (value: string) => {
    setUser(value || 'Guest');
    setNotifications([
      '✅ Login successful',
      ...notifications,
    ]);
  };

  const placeOrder = () => {
    setNotifications([
      '🎉 Your order has been placed!',
      ...notifications,
    ]);
    setCart([]);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        cart,
        branch,
        notifications,
        total,
        points,
        setBranch,
        addToCart,
        removeFromCart,
        login,
        placeOrder,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};export default AppProvider;