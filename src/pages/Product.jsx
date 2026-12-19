import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  Minus,
  Plus,
  ArrowRight,
  Check,
  Truck,
} from "lucide-react";
import { products, productById, money, ratingFor } from "../data/products";
import { useShop } from "../context/ShopContext";
import ProductCard, { ProductImage, Stars } from "../components/ProductCard";
import ReviewWizard, { ReviewCard } from "../components/ReviewWizard";
import {
  PageHeading,
  SectionHeading,
  FAQ,
  EmptyState,
} from "../components/Shared";
export default function Product() {
  const { id } = useParams();
  return <ProductDetail key={id} id={id} />;
}
function ProductDetail({ id }) {
  const p = productById(id);
  const { addToCart, favorites, toggleFavorite, reviews } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [review, setReview] = useState(false);
  if (!p)
    return (
      <EmptyState
        title="Товар не найден"
        description="В каталоге есть другие товары."
      />
    );
  const list = reviews.filter((r) => r.productId === id);
  const rating = ratingFor(p, reviews);
  return (
    <div className="container page">
      <PageHeading kicker="Каталог / Товар" title={p.name} />
      <div className="product-detail">
        <ProductImage product={p} className="large-product" />
        <div className="detail-info">
          <span className="eyebrow">{p.category}</span>
          <div className="detail-rating">
            <Stars rating={rating} />
            <a
              href="#reviews"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("reviews")
                  .scrollIntoView({ behavior: "smooth" });
              }}
            >
              {list.length} отзыв(ов)
            </a>
          </div>
          <h2>{p.name}</h2>
          <p>{p.desc}</p>
          <div className="detail-specs">
            <span>
              Объём <b>{p.weight}</b>
            </span>
            <span>
              Вариант <b>{p.flavor}</b>
            </span>
          </div>
          <div className="detail-price">
            {money(p.price)} {p.oldPrice && <del>{money(p.oldPrice)}</del>}
          </div>
          <p className="stock">
            <Check size={18} /> В наличии (демо)
          </p>
          <div className="detail-actions">
            <div className="quantity">
              <button
                aria-label="Уменьшить количество"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                <Minus size={18} />
              </button>
              <span>{quantity}</span>
              <button
                aria-label="Увеличить количество"
                onClick={() => setQuantity((q) => Math.min(99, q + 1))}
              >
                <Plus size={18} />
              </button>
            </div>
            <button
              className="btn primary"
              onClick={() => addToCart(id, quantity)}
            >
              <ShoppingBag size={20} /> В корзину
            </button>
            <button
              className={
                "btn secondary heart-detail " +
                (favorites.includes(id) ? "selected" : "")
              }
              aria-label="Избранное товара"
              onClick={() => toggleFavorite(id)}
            >
              <Heart fill={favorites.includes(id) ? "currentColor" : "none"} />
            </button>
          </div>
          <div className="detail-delivery">
            <Truck size={23} />
            <span>
              Доставка от 350 ₽<small>Бесплатно при заказе от 5 000 ₽</small>
            </span>
          </div>
        </div>
      </div>
      <section className="section">
        <SectionHeading title="Описание и характеристики" />
        <div className="spec-panel">
          <p>{p.desc}</p>
          <dl>
            <div>
              <dt>Категория</dt>
              <dd>{p.category}</dd>
            </div>
            <div>
              <dt>Вес / объём</dt>
              <dd>{p.weight}</dd>
            </div>
            <div>
              <dt>Вкус / тип</dt>
              <dd>{p.flavor}</dd>
            </div>
            <div>
              <dt>Основной состав / материал</dt>
              <dd>{p.spec}</dd>
            </div>
          </dl>
          <p className="muted">
            Демонстрационные характеристики; перед применением реального
            продукта проверьте его маркировку.
          </p>
        </div>
      </section>
      <section className="section" id="reviews">
        <div className="section-heading">
          <h2>Отзывы о товаре</h2>
          <button className="btn secondary" onClick={() => setReview(true)}>
            Написать отзыв
          </button>
        </div>
        {list.length ? (
          <div className="review-grid">
            {list.map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </div>
        ) : (
          <p className="muted">Пока отзывов нет. Будь первым!</p>
        )}
      </section>
      <section className="section">
        <SectionHeading title="С этим товаром смотрят" link="/catalog" />
        <div className="products-grid">
          {products
            .filter((x) => x.id !== id)
            .slice(0, 4)
            .map((x) => (
              <ProductCard product={x} key={x.id} />
            ))}
        </div>
      </section>
      <FAQ />
      {review && (
        <ReviewWizard productId={id} onClose={() => setReview(false)} />
      )}
    </div>
  );
}
