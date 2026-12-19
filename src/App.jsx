import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Favorites from "./pages/Favorites";
import { About, Contacts, Consultation } from "./pages/Info";
import Account from "./pages/Account";
import { EmptyState } from "./components/Shared";
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="catalog" element={<Catalog />} />
        <Route path="product/:id" element={<Product />} />
        <Route path="cart" element={<Cart />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="about" element={<About />} />
        <Route path="contacts" element={<Contacts />} />
        <Route path="consultation" element={<Consultation />} />
        <Route path="account" element={<Account />} />
        <Route
          path="*"
          element={
            <EmptyState
              title="Страница не найдена"
              description="Вернитесь в каталог или на главную."
            />
          }
        />
      </Route>
    </Routes>
  );
}
