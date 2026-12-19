import { useState } from "react";
import { Link } from "react-router-dom";
import {
  UserRound,
  ShoppingBag,
  CalendarDays,
  Heart,
  LogOut,
  ArrowRight,
} from "lucide-react";
import { useShop } from "../context/ShopContext";
import { money } from "../data/products";
import {
  PageHeading,
  FAQ,
  SectionHeading,
  EmptyState,
} from "../components/Shared";
export default function Account() {
  const {
    profile,
    setProfile,
    orders,
    appointments,
    cancelAppointment,
    favorites,
    notify,
  } = useShop();
  const [name, setName] = useState(profile?.name || "");
  const [tab, setTab] = useState("orders");
  return (
    <div className="container page">
      <PageHeading
        kicker="Личный кабинет"
        title="Личный кабинет"
        description="Управляй демонстрационным профилем, покупками и записями."
      />
      <div className="account-layout">
        <aside className="panel account-profile">
          <div className="profile-icon">
            <UserRound size={36} />
          </div>
          <h2>{profile ? profile.name : "Гость"}</h2>
          <p className="muted">
            Локальный демо-профиль, без регистрации на сервере.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (name.trim().length >= 2) {
                setProfile({ name: name.trim() });
                notify("Профиль сохранён");
              }
            }}
          >
            <label>
              Имя или псевдоним
              <input
                required
                minLength={2}
                maxLength={50}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Имя"
              />
            </label>
            <button
              className="btn primary full"
              disabled={name.trim().length < 2}
            >
              {profile ? "Сохранить имя" : "Создать демо-профиль"}
            </button>
          </form>
          {profile && (
            <button
              className="btn secondary full"
              onClick={() => {
                setProfile(null);
                setName("");
                notify("Вы вышли из демо-профиля");
              }}
            >
              <LogOut size={18} /> Выйти
            </button>
          )}
          <Link className="text-link" to="/favorites">
            <Heart size={20} /> Избранное ({favorites.length})
          </Link>
        </aside>
        <section className="panel history-panel">
          <div className="tabs">
            <button
              className={tab === "orders" ? "active" : ""}
              onClick={() => setTab("orders")}
            >
              <ShoppingBag size={18} /> Покупки ({orders.length})
            </button>
            <button
              className={tab === "appointments" ? "active" : ""}
              onClick={() => setTab("appointments")}
            >
              <CalendarDays size={18} /> Консультации ({appointments.length})
            </button>
          </div>
          {tab === "orders" ? (
            orders.length ? (
              <div className="history-list">
                {orders.map((o) => (
                  <details key={o.id}>
                    <summary>
                      <div>
                        <b>{o.id}</b>
                        <small>
                          {o.date} · {o.delivery}
                        </small>
                      </div>
                      <b>{money(o.total)}</b>
                      <span className="status">Демо</span>
                    </summary>
                    {o.items.map((i) => (
                      <p key={i.id}>
                        {i.name} × {i.quantity} — {money(i.price * i.quantity)}
                      </p>
                    ))}
                  </details>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={ShoppingBag}
                title="Нет заказов"
                description="Оформи заказ в корзине — здесь появится история."
              />
            )
          ) : appointments.length ? (
            <div className="history-list">
              {appointments.map((a) => (
                <article className="appointment" key={a.id}>
                  <div>
                    <strong>{a.topic}</strong>
                    <p>
                      {a.date} · {a.time} · {a.name}
                    </p>
                    <span className="status">
                      {a.cancelled ? "Отменена" : "Запланирована (демо)"}
                    </span>
                  </div>
                  {!a.cancelled && (
                    <button
                      className="btn secondary"
                      onClick={() => cancelAppointment(a.id)}
                    >
                      Отменить
                    </button>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={CalendarDays}
              title="Нет записей"
              description="Выбери удобное время консультации."
              link="/consultation"
              label="Записаться"
            />
          )}
        </section>
      </div>
      <section className="section">
        <SectionHeading title="Быстрые действия" />
        <div className="info-grid">
          {[
            ["/catalog", "Каталог", "Найди подходящие товары"],
            ["/cart", "Корзина", "Оформи демонстрационный заказ"],
            ["/consultation", "Консультация", "Выбери дату и время"],
          ].map(([url, t, d]) => (
            <Link className="panel shortcut" to={url} key={url}>
              <h3>{t}</h3>
              <p>{d}</p>
              <ArrowRight />
            </Link>
          ))}
        </div>
      </section>
      <FAQ />
    </div>
  );
}
