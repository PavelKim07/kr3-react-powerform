import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  MapPin,
  Clock,
  Mail,
  MessageCircle,
  CalendarDays,
  ShieldCheck,
  Dumbbell,
  Package,
  CheckCircle2,
} from "lucide-react";
import { useShop } from "../context/ShopContext";
import {
  PageHeading,
  Benefits,
  FAQ,
  SectionHeading,
  Success,
} from "../components/Shared";
export function About() {
  return (
    <div className="container page">
      <PageHeading
        kicker="О магазине"
        title="Движение — наш стиль жизни"
        description="POWERFORM — современный учебный магазин спортивного питания."
      />
      <div className="about-hero">
        <div>
          <span className="eyebrow">НАША ИСТОРИЯ</span>
          <h2>Поддерживаем твой ритм</h2>
          <p>
            Мы создали пространство, где удобно выбирать тренировочные
            аксессуары и спортивное питание. Простой каталог, понятные карточки
            товаров и помощь с навигацией — всё, чтобы меньше времени тратить на
            поиск.
          </p>
          <Link className="btn primary" to="/catalog">
            Изучить каталог <ArrowRight />
          </Link>
        </div>
        <div className="about-photo" />
      </div>
      <Benefits />
      <section className="section">
        <SectionHeading title="Наш подход" />
        <div className="info-grid">
          {[
            [
              ShieldCheck,
              "Прозрачность",
              "У каждого товара указаны демонстрационные характеристики, категория, стоимость и отзывы.",
            ],
            [
              Dumbbell,
              "Для разных тренировок",
              "Каталог объединяет разные категории: от протеина и электролитов до спортивных шейкеров.",
            ],
            [
              Package,
              "Простые покупки",
              "Сохраняй избранное, меняй количество в корзине, оформляй заказы и отслеживай историю.",
            ],
          ].map(([Icon, title, desc]) => (
            <article className="panel info-card" key={title}>
              <Icon size={32} />
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <SectionHeading title="Учебный проект" />
        <div className="panel">
          <h3>КР №3 · React JS</h3>
          <p>
            Проект выполнил Ким Павел Владимирович, группа ЭФБО-09-25, РТУ
            МИРЭА. Это демонстрационный интернет-магазин: все товары, цены,
            контактные данные и стартовые отзывы являются примерами.
          </p>
          <p>
            Заказы, записи и отзывы сохраняются локально. Реальной оплаты,
            поставок или передачи данных на сервер нет.
          </p>
        </div>
      </section>
      <FAQ />
    </div>
  );
}
export function Contacts() {
  const [sent, setSent] = useState(false);
  return (
    <div className="container page">
      <PageHeading
        kicker="Контакты"
        title="Мы на связи"
        description="Вопросы о каталоге, учебном заказе или работе сайта."
      />
      <div className="contacts-grid">
        <div className="contact-list">
          {[
            [MapPin, "Адрес", "Москва, просп. Вернадского, 78 (учебный адрес)"],
            [Clock, "Режим работы", "Ежедневно, 10:00–21:00 (демо)"],
            [Mail, "Электронная почта", "hello@powerform.example (демо)"],
            [
              MessageCircle,
              "Консультант",
              "Открой чат или запишись на консультацию.",
            ],
          ].map(([Icon, title, desc]) => (
            <div className="panel contact-item" key={title}>
              <Icon size={25} />
              <div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </div>
          ))}
          <a
            className="btn secondary"
            href="https://www.openstreetmap.org/search?query=Москва%2C%20проспект%20Вернадского%2C%2078"
            target="_blank"
            rel="noreferrer"
          >
            Посмотреть учебный адрес на карте <ArrowRight />
          </a>
        </div>
        <form
          className="panel form-panel"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            e.currentTarget.reset();
          }}
        >
          <h2>Обратная связь</h2>
          <p className="muted">
            Форма демонстрирует проверку и локальное подтверждение, сообщение не
            отправляется.
          </p>
          {sent && <Success>Спасибо! Демо-обращение принято.</Success>}
          <label>
            Имя
            <input required minLength={2} placeholder="Имя или псевдоним" />
          </label>
          <label>
            Тема
            <select required defaultValue="Каталог">
              <option>Каталог</option>
              <option>Заказ</option>
              <option>Работа сайта</option>
            </select>
          </label>
          <label>
            Сообщение
            <textarea
              required
              minLength={5}
              rows={5}
              placeholder="Твой вопрос"
            />
          </label>
          <button className="btn primary full">
            Отправить <ArrowRight />
          </button>
        </form>
      </div>
      <section className="section">
        <div className="feature-banner">
          <div>
            <h2>Поговорим о твоих вопросах?</h2>
            <p>Забронируй демонстрационную встречу с консультантом.</p>
            <Link className="btn primary" to="/consultation">
              Запись на консультацию <ArrowRight />
            </Link>
          </div>
          <div className="banner-art">
            <CalendarDays size={90} />
          </div>
        </div>
      </section>
      <FAQ />
    </div>
  );
}
export function Consultation() {
  const { profile, bookAppointment, appointments } = useShop();
  const [date, setDate] = useState("");
  const [time, setTime] = useState("12:00");
  const [topic, setTopic] = useState("Навигация по каталогу");
  const [name, setName] = useState(profile?.name || "");
  const [done, setDone] = useState(false);
  const today = new Date().toLocaleDateString("sv-SE");
  const taken = appointments.some(
    (a) => a.date === date && a.time === time && !a.cancelled,
  );
  return (
    <div className="container page">
      <PageHeading
        kicker="Консультация"
        title="Запись на консультацию"
        description="Выбери удобную дату, время и тему. Запись сохранится в личном кабинете."
      />
      <div className="contacts-grid">
        <div className="panel consulting-info">
          <MessageCircle size={54} />
          <h2>Разберёмся вместе</h2>
          <p>
            Помощь с каталогом, оформлением заказа и выбором категории товара.
            Формат — демонстрационная запись на 20 минут.
          </p>
          <p>
            Консультация не является медицинской услугой и не предусматривает
            индивидуальных рекомендаций по здоровью.
          </p>
          <Link to="/account" className="text-link">
            Мои записи <ArrowRight />
          </Link>
        </div>
        <form
          className="panel form-panel"
          onSubmit={(e) => {
            e.preventDefault();
            if (!taken && date >= today) {
              bookAppointment({ name: name.trim(), date, time, topic });
              setDone(true);
            }
          }}
        >
          <h2>Выбрать время</h2>
          {done && (
            <Success>
              Запись добавлена.{" "}
              <Link to="/account">Открыть личный кабинет</Link>
            </Success>
          )}
          <label>
            Имя или псевдоним
            <input
              required
              minLength={2}
              maxLength={50}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            Тема
            <select value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option>Навигация по каталогу</option>
              <option>Оформление заказа</option>
              <option>Сравнение категорий товаров</option>
            </select>
          </label>
          <div className="form-row">
            <label>
              Дата
              <input
                type="date"
                required
                min={today}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </label>
            <label>
              Время
              <select value={time} onChange={(e) => setTime(e.target.value)}>
                {["10:00", "12:00", "14:00", "16:00", "18:00", "20:00"].map(
                  (t) => (
                    <option key={t}>{t}</option>
                  ),
                )}
              </select>
            </label>
          </div>
          {taken && (
            <p className="error">
              Это время уже занято вашей записью. Выбери другое.
            </p>
          )}
          <button
            className="btn primary full"
            disabled={taken || name.trim().length < 2 || !date || date < today}
          >
            Записаться <ArrowRight />
          </button>
        </form>
      </div>
      <section className="section">
        <SectionHeading title="Как проходит запись" />
        <div className="info-grid">
          {[
            ["1. Выбор темы", "Выбери вопрос, который хочешь обсудить."],
            ["2. Время", "Укажи свободный день и время."],
            [
              "3. Подтверждение",
              "Запись появится в личном кабинете, где её можно отменить.",
            ],
          ].map(([t, d]) => (
            <article className="panel" key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
      <FAQ />
    </div>
  );
}
