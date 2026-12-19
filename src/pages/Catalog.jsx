import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";
import { products, categories, money, ratingFor } from "../data/products";
import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";
import { PageHeading, Benefits, FAQ, EmptyState } from "../components/Shared";
export default function Catalog() {
  const { reviews } = useShop();
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const category = params.get("category") || "";
  const sort = params.get("sort") || "popular";
  const max = Number(params.get("max") || 5000);
  const promo = params.get("promo") === "1";
  const set = (key, v) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (v) next.set(key, v);
        else next.delete(key);
        return next;
      },
      { replace: true },
    );
  const list = products
    .filter(
      (p) =>
        (!category || p.category === category) &&
        p.price <= max &&
        (!promo || p.oldPrice) &&
        [p.name, p.category, p.flavor, p.desc]
          .join(" ")
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
    )
    .sort((a, b) =>
      sort === "asc"
        ? a.price - b.price
        : sort === "desc"
          ? b.price - a.price
          : sort === "rating"
            ? ratingFor(b, reviews) - ratingFor(a, reviews)
            : 0,
    );
  return (
    <div className="container page">
      <PageHeading
        kicker="Каталог"
        title="Каталог товаров"
        description="Спортивное питание, минералы и аксессуары — найди нужное за пару кликов."
      />
      <div className="catalog-layout">
        <aside className="filters">
          <h3>
            <SlidersHorizontal size={20} /> Фильтры
          </h3>
          <div className="filter-section">
            <strong>Категория</strong>
            <button
              className={!category ? "filter-active" : ""}
              onClick={() => set("category", "")}
            >
              Все товары <span>{products.length}</span>
            </button>
            {categories.map((c) => (
              <button
                key={c.name}
                className={category === c.name ? "filter-active" : ""}
                onClick={() => set("category", c.name)}
              >
                {c.name}
                <span>
                  {products.filter((p) => p.category === c.name).length}
                </span>
              </button>
            ))}
          </div>
          <div className="filter-section">
            <label>
              Цена до: <b>{money(max)}</b>
              <input
                type="range"
                min="200"
                max="5000"
                step="100"
                value={max}
                onChange={(e) => set("max", e.target.value)}
              />
            </label>
            <div className="range-label">
              <span>200 ₽</span>
              <span>5 000 ₽</span>
            </div>
          </div>
          <label className="check">
            <input
              type="checkbox"
              checked={promo}
              onChange={(e) => set("promo", e.target.checked ? "1" : "")}
            />{" "}
            Только со скидкой
          </label>
          <button className="btn secondary reset" onClick={() => setParams({})}>
            <RotateCcw size={16} /> Сбросить фильтры
          </button>
        </aside>
        <div className="catalog-results">
          <div className="catalog-toolbar">
            <label className="search-field">
              <Search size={20} />
              <input
                aria-label="Поиск товаров"
                placeholder="Название, категория или вкус"
                value={q}
                onChange={(e) => set("q", e.target.value)}
              />
            </label>
            <select
              aria-label="Сортировка"
              value={sort}
              onChange={(e) => set("sort", e.target.value)}
            >
              <option value="popular">По популярности</option>
              <option value="asc">Сначала дешевле</option>
              <option value="desc">Сначала дороже</option>
              <option value="rating">По рейтингу</option>
            </select>
          </div>
          <p className="muted result-count">Найдено товаров: {list.length}</p>
          {list.length ? (
            <div className="products-grid catalog-grid">
              {list.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Search size={45} />
              <h2>Ничего не найдено</h2>
              <p>Измени параметры фильтра или поисковый запрос.</p>
              <button className="btn primary" onClick={() => setParams({})}>
                Сбросить фильтры
              </button>
            </div>
          )}
        </div>
      </div>
      <Benefits />
      <FAQ />
    </div>
  );
}
