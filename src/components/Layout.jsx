import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  Activity,
  Heart,
  ShoppingBag,
  UserRound,
  Sun,
  Moon,
  Menu,
  X,
  Search,
  ArrowUp,
  MapPin,
  Mail,
  Phone,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { useShop } from "../context/ShopContext";
import Consultant from "./Consultant";
export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Powerform — главная">
      <span className="logo-symbol">
        <Activity size={25} strokeWidth={3} />
      </span>
      POWER<span>FORM</span>
      <small>.</small>
    </Link>
  );
}
const nav = [
  ["/", "Главная"],
  ["/catalog", "Каталог"],
  ["/about", "О магазине"],
  ["/contacts", "Контакты"],
];
export function Navbar() {
  const { theme, toggleTheme, favorites, count } = useShop();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => setMenu(false), [location.pathname, location.search]);
  return (
    <header className="navbar">
      <div className="topline">
        <div className="container">
          <span>
            <MapPin size={13} /> Москва · демонстрационный магазин
          </span>
          <span>Бесплатная доставка от 5 000 ₽</span>
          <Link to="/contacts">
            Помощь <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
      <div className="container nav-main">
        <Logo />
        <nav
          className={menu ? "nav-links open" : "nav-links"}
          aria-label="Главное меню"
        >
          {nav.map(([url, label]) => (
            <NavLink key={url} to={url} end={url === "/"}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <form
            className="nav-search"
            onSubmit={(e) => {
              e.preventDefault();
              navigate("/catalog?q=" + encodeURIComponent(search));
              setSearch("");
            }}
          >
            <Search size={17} />
            <input
              aria-label="Поиск по магазину"
              placeholder="Поиск"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </form>
          <button
            className="icon-btn theme-toggle"
            aria-label="Переключить тему"
            title="Переключить тему"
            onClick={toggleTheme}
          >
            {theme === "light" ? <Moon /> : <Sun />}
          </button>
          <Link
            className="icon-btn"
            to="/favorites"
            aria-label="Избранное"
            title="Избранное"
          >
            <Heart />
            {favorites.length > 0 && (
              <b className="counter">{favorites.length}</b>
            )}
          </Link>
          <Link
            className="icon-btn"
            to="/account"
            title="Личный кабинет"
            aria-label="Личный кабинет"
          >
            <UserRound />
          </Link>
          <Link
            className="icon-btn cart-nav"
            to="/cart"
            title="Корзина"
            aria-label="Корзина"
          >
            <ShoppingBag />
            {count > 0 && <b className="counter">{count}</b>}
          </Link>
          <button
            className="icon-btn mobile-toggle"
            aria-expanded={menu}
            aria-label="Открыть меню"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p>Спортивное питание и аксессуары для тех, кто выбирает движение.</p>
          <span className="footer-note">Учебный проект · РТУ МИРЭА</span>
        </div>
        <div>
          <h3>Навигация</h3>
          {nav.map(([url, label]) => (
            <Link key={url} to={url}>
              {label}
            </Link>
          ))}
          <Link to="/favorites">Избранное</Link>
        </div>
        <div>
          <h3>Покупателям</h3>
          <Link to="/cart">Корзина и доставка</Link>
          <Link to="/account">Личный кабинет</Link>
          <Link to="/consultation">Консультация</Link>
          <Link to="/about#faq">Частые вопросы</Link>
        </div>
        <div>
          <h3>Контакты</h3>
          <p>
            <MapPin size={17} /> Москва, просп. Вернадского, 78 (учебный адрес)
          </p>
          <p>
            <Clock size={17} /> Пн–Вс, 10:00–21:00
          </p>
          <p>
            <Mail size={17} /> hello@powerform.example
          </p>
          <Link to="/contacts">
            Написать нам <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} POWERFORM</span>
        <span>Ким Павел · ЭФБО-09-25 · КР №3</span>
        <span>Демо-магазин. Без реальной оплаты.</span>
      </div>
    </footer>
  );
}
function ScrollTop() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.round((window.scrollY / max) * 100) : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    progress > 3 && (
      <button
        className="scroll-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Наверх"
      >
        <ArrowUp size={19} />
        <small>{progress}%</small>
      </button>
    )
  );
}
export default function Layout() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() =>
        document.getElementById(location.hash.slice(1))?.scrollIntoView(),
      );
    } else window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname, location.hash]);
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ScrollTop />
      <Consultant />
    </>
  );
}
