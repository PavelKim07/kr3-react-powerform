import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { useShop } from "../context/ShopContext";
import { money, products } from "../data/products";
import { ProductImage } from "../components/ProductCard";
import ProductCard from "../components/ProductCard";
import {
  PageHeading,
  SectionHeading,
  EmptyState,
  FAQ,
} from "../components/Shared";
export default function Cart() {
  const {
    cartItems,
    total,
    count,
    updateQuantity,
    removeFromCart,
    createOrder,
    profile,
  } = useShop();
  const [checkout, setCheckout] = useState(false);
  const [delivery, setDelivery] = useState("Курьер");
  const [name, setName] = useState(profile?.name || "");
  const [address, setAddress] = useState("");
  const [done, setDone] = useState(null);
  const shipping = delivery === "Самовывоз" || total >= 5000 ? 0 : 350;
  return (
    <div className="container page">
      <PageHeading
        kicker="Корзина"
        title="Корзина"
        description={
          count
            ? count + " товар(ов) в корзине"
            : "Здесь будут товары, которые ты выберешь."
        }
      />
      {done ? (
        <div className="confirmation">
          <CheckCircle2 size={54} />
          <h2>Заказ {done.id} оформлен!</h2>
          <p>
            Демонстрационный заказ на {money(done.total)} сохранён в истории
            покупок. Деньги не списаны.
          </p>
          <div className="hero-actions">
            <Link className="btn primary" to="/account">
              История заказов <ArrowRight />
            </Link>
            <Link className="btn secondary" to="/catalog">
              Продолжить покупки
            </Link>
          </div>
        </div>
      ) : cartItems.length ? (
        <div className="cart-layout">
          <div>
            {checkout ? (
              <form
                className="panel checkout"
                onSubmit={(e) => {
                  e.preventDefault();
                  const order = createOrder({
                    name: name.trim(),
                    delivery,
                    shipping,
                  });
                  setDone(order);
                  setCheckout(false);
                }}
              >
                <button
                  type="button"
                  className="text-link"
                  onClick={() => setCheckout(false)}
                >
                  <ArrowLeft size={17} /> Вернуться в корзину
                </button>
                <h2>Оформление заказа</h2>
                <p className="muted">
                  Демо-форма. Используйте вымышленные данные. Реальная отправка
                  не производится.
                </p>
                <label>
                  Имя / псевдоним
                  <input
                    required
                    minLength={2}
                    maxLength={50}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Покупатель"
                  />
                </label>
                <label>
                  Способ получения
                  <select
                    value={delivery}
                    onChange={(e) => setDelivery(e.target.value)}
                  >
                    <option>Курьер</option>
                    <option>Самовывоз</option>
                  </select>
                </label>
                {delivery === "Курьер" && (
                  <label>
                    Демонстрационный адрес
                    <input
                      required
                      minLength={5}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Москва, учебный адрес"
                    />
                  </label>
                )}
                <label className="check">
                  <input type="checkbox" required /> Понимаю, что заказ учебный
                  и без оплаты
                </label>
                <button
                  className="btn primary full"
                  disabled={
                    name.trim().length < 2 ||
                    (delivery === "Курьер" && address.trim().length < 5)
                  }
                >
                  Подтвердить демо-заказ <ArrowRight />
                </button>
              </form>
            ) : (
              <div className="cart-items">
                {cartItems.map(({ product: p, quantity }) => (
                  <article className="cart-item" key={p.id}>
                    <Link to={"/product/" + p.id}>
                      <ProductImage product={p} />
                    </Link>
                    <div>
                      <Link className="product-name" to={"/product/" + p.id}>
                        {p.name}
                      </Link>
                      <p className="muted">
                        {p.weight} · {p.flavor}
                      </p>
                      <b>{money(p.price)}</b>
                    </div>
                    <div className="quantity">
                      <button
                        aria-label="Уменьшить количество"
                        onClick={() => updateQuantity(p.id, quantity - 1)}
                      >
                        <Minus size={17} />
                      </button>
                      <span>{quantity}</span>
                      <button
                        aria-label="Увеличить количество"
                        onClick={() => updateQuantity(p.id, quantity + 1)}
                      >
                        <Plus size={17} />
                      </button>
                    </div>
                    <strong>{money(p.price * quantity)}</strong>
                    <button
                      className="icon-btn delete"
                      aria-label={"Удалить " + p.name}
                      onClick={() => removeFromCart(p.id)}
                    >
                      <Trash2 size={20} />
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
          <aside className="panel order-summary">
            <h2>Ваш заказ</h2>
            <div>
              <span>Товары ({count})</span>
              <strong>{money(total)}</strong>
            </div>
            <div>
              <span>Доставка</span>
              <strong>{shipping === 0 ? "Бесплатно" : money(shipping)}</strong>
            </div>
            <hr />
            <div className="summary-total">
              <span>Итого</span>
              <strong>{money(total + shipping)}</strong>
            </div>
            {!checkout && (
              <button
                className="btn primary full"
                onClick={() => setCheckout(true)}
              >
                Оформить заказ <ArrowRight />
              </button>
            )}
            <p className="muted">
              {delivery === "Самовывоз"
                ? "Самовывоз бесплатный"
                : total >= 5000
                  ? "Бесплатная доставка!"
                  : "До бесплатной доставки " + money(5000 - total)}
            </p>
            <div className="shipping-track">
              <span
                style={{ width: Math.min(100, (total / 5000) * 100) + "%" }}
              />
            </div>
          </aside>
        </div>
      ) : (
        <EmptyState
          icon={ShoppingBag}
          title="Твоя корзина пока пуста"
          description="Добавь товары из каталога, чтобы оформить заказ."
        />
      )}
      <section className="section">
        <SectionHeading title="Может пригодиться" link="/catalog" />
        <div className="products-grid">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
      <FAQ />
    </div>
  );
}
