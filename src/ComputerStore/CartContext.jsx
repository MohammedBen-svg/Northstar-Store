import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const readStorage = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); }
  catch { return fallback; }
};
const itemKey = (item) => item.cartLineId || item.id;

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => readStorage("northstar-cart", []));
  const [wishlist, setWishlist] = useState(() => readStorage("northstar-wishlist", []));
  const [savedLists, setSavedLists] = useState(() => readStorage("northstar-saved-lists", []));
  const [compare, setCompare] = useState(() => readStorage("northstar-compare", []));
  const [viewed, setViewed] = useState(() => readStorage("northstar-viewed", []));
  const [orders, setOrders] = useState(() => readStorage("northstar-orders", []));
  const [account, setAccount] = useState(() => readStorage("northstar-account", null));
  const [members, setMembers] = useState(() => readStorage("northstar-members", []));
  const [currency, setCurrency] = useState(() => readStorage("northstar-currency", "USD"));
  const [theme, setTheme] = useState(() => readStorage("northstar-theme", "light"));
  useEffect(() => { localStorage.setItem("northstar-cart", JSON.stringify(items)); }, [items]);
  useEffect(() => { localStorage.setItem("northstar-wishlist", JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem("northstar-saved-lists", JSON.stringify(savedLists)); }, [savedLists]);
  useEffect(() => { localStorage.setItem("northstar-compare", JSON.stringify(compare)); }, [compare]);
  useEffect(() => { localStorage.setItem("northstar-viewed", JSON.stringify(viewed)); }, [viewed]);
  useEffect(() => { localStorage.setItem("northstar-orders", JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem("northstar-account", JSON.stringify(account)); }, [account]);
  useEffect(() => { localStorage.setItem("northstar-members", JSON.stringify(members)); }, [members]);
  useEffect(() => { localStorage.setItem("northstar-currency", JSON.stringify(currency)); }, [currency]);
  useEffect(() => { localStorage.setItem("northstar-theme", JSON.stringify(theme)); document.documentElement.dataset.theme = theme; document.documentElement.style.colorScheme = theme; }, [theme]);

  const value = useMemo(() => ({
    items, wishlist, savedLists, compare, viewed, orders, currency, account, theme, setTheme,
    createSavedList: (name) => { const id = Date.now().toString(); setSavedLists((current) => [...current, { id, name, productIds: [] }]); return id; },
    toggleSavedListProduct: (listId, productId) => setSavedLists((current) => current.map((list) => list.id === listId ? { ...list, productIds: list.productIds.includes(productId) ? list.productIds.filter((id) => id !== productId) : [...list.productIds, productId] } : list)),
    register: (profile) => { setMembers((current) => [...current.filter((member) => member.email !== profile.email), profile]); setAccount({ name: profile.name, email: profile.email }); },
    login: (email, password) => { const member = members.find((item) => item.email === email && item.password === password); if (!member) return false; setAccount({ name: member.name, email: member.email }); return true; },
    logout: () => setAccount(null),
    setCurrency: (nextCurrency) => {
      localStorage.setItem("northstar-currency", JSON.stringify(nextCurrency));
      setCurrency(nextCurrency);
    },
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    add: (product) => setItems((current) => {
      const key = itemKey(product);
      const found = current.find((item) => itemKey(item) === key);
      return found ? current.map((item) => itemKey(item) === key ? { ...item, quantity: item.quantity + (product.quantity || 1) } : item) : [...current, { ...product, quantity: product.quantity || 1 }];
    }),
    setQuantity: (key, quantity) => setItems((current) => quantity < 1 ? current.filter((item) => itemKey(item) !== key) : current.map((item) => itemKey(item) === key ? { ...item, quantity } : item)),
    remove: (key) => setItems((current) => current.filter((item) => itemKey(item) !== key)),
    clear: () => setItems([]),
    toggleWishlist: (product) => setWishlist((current) => current.some((item) => item.id === product.id) ? current.filter((item) => item.id !== product.id) : [...current, product]),
    toggleCompare: (product) => setCompare((current) => current.some((item) => item.id === product.id) ? current.filter((item) => item.id !== product.id) : current.length < 3 ? [...current, product] : current),
    clearCompare: () => setCompare([]),
    markViewed: (product) => setViewed((current) => [product, ...current.filter((item) => item.id !== product.id)].slice(0, 6)),
    saveOrder: (order) => setOrders((current) => [order, ...current]),
  }), [items, wishlist, savedLists, compare, viewed, orders, currency, account, members, theme]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
