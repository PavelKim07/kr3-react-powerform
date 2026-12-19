import { Heart } from "lucide-react";
import { useShop } from "../context/ShopContext";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import {
  PageHeading,
  EmptyState,
  SectionHeading,
  FAQ,
} from "../components/Shared";
export default function Favorites() {
  const { favorites } = useShop();
  const list = products.filter((p) => favorites.includes(p.id));
  return (
    <div className="container page">
      <PageHeading
        kicker="Избранное"
        title="Избранное"
        description="Сохраняй понравившиеся товары и возвращайся к ним позже."
      />
      {list.length ? (
        <div className="products-grid">
          {list.map((p) => (
            <ProductCard product={p} key={p.id} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Heart}
          title="Здесь будут любимые товары"
          description="Нажми на сердечко в каталоге, чтобы добавить товар."
        />
      )}
      <section className="section">
        <SectionHeading title="Обрати внимание" link="/catalog" />
        <div className="products-grid">
          {products
            .filter((p) => !favorites.includes(p.id))
            .slice(0, 4)
            .map((p) => (
              <ProductCard product={p} key={p.id} />
            ))}
        </div>
      </section>
      <FAQ />
    </div>
  );
}
