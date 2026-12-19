import { Link } from "react-router-dom";
import { Heart, Plus, Star } from "lucide-react";
import { money, ratingFor } from "../data/products";
import { useShop } from "../context/ShopContext";
export function ProductImage({ product, className = "" }) {
  return (
    <div
      role="img"
      aria-label={product.name}
      className={"product-image " + className}
      style={{
        backgroundPosition: `${(product.cell % 3) * 50}% ${Math.floor(product.cell / 3) * 50}%`,
      }}
    />
  );
}
export function Stars({ rating }) {
  return (
    <span className="stars">
      <Star size={15} fill="currentColor" />
      <b>{Number(rating).toFixed(1)}</b>
    </span>
  );
}
export default function ProductCard({ product: p }) {
  const { favorites, toggleFavorite, addToCart, reviews } = useShop();
  const rating = ratingFor(p, reviews);
  return (
    <article className="product-card">
      <div className="product-visual">
        <Link to={"/product/" + p.id}>
          <ProductImage product={p} />
        </Link>
        {p.tag && <span className="product-tag">{p.tag}</span>}
        <button
          className={
            "favorite-btn " + (favorites.includes(p.id) ? "selected" : "")
          }
          aria-label={
            favorites.includes(p.id)
              ? "Убрать из избранного"
              : "Добавить в избранное"
          }
          onClick={() => toggleFavorite(p.id)}
        >
          <Heart
            size={20}
            fill={favorites.includes(p.id) ? "currentColor" : "none"}
          />
        </button>
      </div>
      <div className="product-info">
        <div className="product-meta">
          <span>
            {p.category} · {p.weight}
          </span>
          <Stars rating={rating} />
        </div>
        <Link className="product-name" to={"/product/" + p.id}>
          {p.name}
        </Link>
        <span className="muted">{p.flavor}</span>
        <div className="product-bottom">
          <div>
            <strong>{money(p.price)}</strong>
            {p.oldPrice && <del>{money(p.oldPrice)}</del>}
          </div>
          <button
            className="add-btn"
            aria-label={"Добавить " + p.name + " в корзину"}
            onClick={() => addToCart(p.id)}
          >
            <Plus size={23} />
          </button>
        </div>
      </div>
    </article>
  );
}
