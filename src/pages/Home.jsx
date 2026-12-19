import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Dumbbell,
  Zap,
  Droplets,
  Flame,
  Leaf,
  ShoppingBag,
  MessageCircle,
} from "lucide-react";
import { products, categories } from "../data/products";
import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";
import ReviewWizard, { ReviewCard } from "../components/ReviewWizard";
import { Benefits, SectionHeading, FAQ } from "../components/Shared";
const icons = [Dumbbell, Zap, Droplets, Flame, Leaf, ShoppingBag];
export default function Home() {
  const { reviews } = useShop();
  const [review, setReview] = useState(false);
  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="hero-kicker">
              <span /> Спортивное питание нового уровня
            </span>
            <h1>
              ТВОЯ ФОРМА.
              <br />
              <em>ТВОЙ РИТМ.</em>
            </h1>
            <p>
              Всё для тренировок, восстановления и движения вперёд. Найди то,
              что подходит именно тебе.
            </p>
            <div className="hero-actions">
              <Link className="btn primary hero-btn" to="/catalog">
                Перейти в каталог <ArrowRight />
              </Link>
              <Link className="btn hero-secondary" to="/consultation">
                Помощь с выбором
              </Link>
            </div>
          </div>
        </div>
      </section>
      <div className="container">
        <Benefits />
        <section className="section">
          <SectionHeading
            title="Найди свою категорию"
            subtitle="Выбирай питание и аксессуары под свой тренировочный ритм."
          />
          <div className="category-grid">
            {categories.map((c, i) => {
              const Icon = icons[i];
              return (
                <Link
                  key={c.name}
                  className="category-card"
                  to={"/catalog?category=" + encodeURIComponent(c.name)}
                >
                  <Icon size={28} />
                  <ArrowUpRight className="category-arrow" size={20} />
                  <strong>{c.name}</strong>
                  <span>{c.desc}</span>
                </Link>
              );
            })}
          </div>
        </section>
        <section className="section featured">
          <SectionHeading
            title="Популярные товары"
            subtitle="Подборка самых интересных позиций ассортимента."
            link="/catalog"
          />
          <div className="products-grid">
            {products.slice(0, 4).map((p) => (
              <ProductCard product={p} key={p.id} />
            ))}
          </div>
        </section>
        <section className="feature-banner">
          <div>
            <span className="eyebrow">PERSONAL SUPPORT</span>
            <h2>Не знаешь, с чего начать?</h2>
            <p>
              Разберись в категориях спортивного питания вместе с нашим
              виртуальным помощником или запишись на консультацию.
            </p>
            <Link className="btn primary" to="/consultation">
              Записаться <ArrowRight size={20} />
            </Link>
          </div>
          <div className="banner-art">
            <MessageCircle size={95} />
            <span>
              POWER
              <br />
              FORM
            </span>
          </div>
        </section>
        <section className="section">
          <div className="section-heading">
            <div>
              <h2>Отзывы покупателей</h2>
              <p>Поделись своим опытом выбора и использования товаров.</p>
            </div>
            <button className="btn secondary" onClick={() => setReview(true)}>
              Написать отзыв <ArrowRight size={17} />
            </button>
          </div>
          <div className="review-grid">
            {reviews.slice(0, 6).map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </div>
        </section>
        <FAQ />
      </div>
      {review && <ReviewWizard onClose={() => setReview(false)} />}
    </>
  );
}
