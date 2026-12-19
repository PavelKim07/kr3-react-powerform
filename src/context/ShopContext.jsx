import { createContext, useContext, useEffect, useState, useRef } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { initialReviews, productById } from "../data/products";
const ShopContext = createContext();
export function ShopProvider({ children }) {
  const [theme, setTheme] = useLocalStorage("theme", "light");
  const [cart, setCart] = useLocalStorage("cart", []);
  const [favorites, setFavorites] = useLocalStorage("favorites", []);
  const [reviews, setReviews] = useLocalStorage("reviews", initialReviews);
  const [profile, setProfile] = useLocalStorage("profile", null);
  const [orders, setOrders] = useLocalStorage("orders", []);
  const [appointments, setAppointments] = useLocalStorage("appointments", []);
  const [toast, setToast] = useState("");
  const timer = useRef();
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => () => clearTimeout(timer.current), []);
  const notify = (message) => {
    setToast(message);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 3200);
  };
  const addToCart = (id, quantity = 1) => {
    setCart((prev) => {
      const exists = prev.find((x) => x.id === id);
      return exists
        ? prev.map((x) =>
            x.id === id
              ? { ...x, quantity: Math.min(99, x.quantity + quantity) }
              : x,
          )
        : [...prev, { id, quantity }];
    });
    notify("Товар добавлен в корзину");
  };
  const updateQuantity = (id, q) =>
    setCart((prev) =>
      q <= 0
        ? prev.filter((x) => x.id !== id)
        : prev.map((x) =>
            x.id === id ? { ...x, quantity: Math.min(99, q) } : x,
          ),
    );
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((x) => x.id !== id));
    notify("Товар удалён");
  };
  const toggleFavorite = (id) => {
    const exists = favorites.includes(id);
    setFavorites((prev) =>
      exists ? prev.filter((x) => x !== id) : [...prev, id],
    );
    notify(exists ? "Удалено из избранного" : "Добавлено в избранное");
  };
  const cartItems = cart
    .map((x) => ({ ...x, product: productById(x.id) }))
    .filter((x) => x.product);
  const total = cartItems.reduce(
    (sum, x) => sum + x.product.price * x.quantity,
    0,
  );
  const count = cartItems.reduce((sum, x) => sum + x.quantity, 0);
  const createOrder = ({ name, delivery, shipping }) => {
    const order = {
      id: "PF-" + Date.now().toString().slice(-9),
      date: new Date().toLocaleDateString("ru-RU"),
      name,
      delivery,
      items: cartItems.map((x) => ({
        id: x.id,
        name: x.product.name,
        price: x.product.price,
        quantity: x.quantity,
      })),
      total: total + shipping,
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    notify("Демонстрационный заказ оформлен");
    return order;
  };
  const addReview = (data) => {
    setReviews((prev) => [
      {
        ...data,
        id: crypto.randomUUID(),
        date: new Date().toLocaleDateString("ru-RU"),
      },
      ...prev,
    ]);
    notify("Отзыв опубликован");
  };
  const bookAppointment = (data) => {
    setAppointments((prev) => [{ ...data, id: crypto.randomUUID() }, ...prev]);
    notify("Консультация записана (демо)");
  };
  const cancelAppointment = (id) => {
    setAppointments((prev) =>
      prev.map((x) => (x.id === id ? { ...x, cancelled: true } : x)),
    );
    notify("Запись отменена");
  };
  return (
    <ShopContext.Provider
      value={{
        theme,
        toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
        cartItems,
        total,
        count,
        addToCart,
        updateQuantity,
        removeFromCart,
        favorites,
        toggleFavorite,
        reviews,
        addReview,
        profile,
        setProfile,
        orders,
        createOrder,
        appointments,
        bookAppointment,
        cancelAppointment,
        notify,
      }}
    >
      {children}
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </ShopContext.Provider>
  );
}
export const useShop = () => useContext(ShopContext);
