import { Link } from "react-router-dom";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Headphones,
  ChevronDown,
  Package,
  CheckCircle2,
} from "lucide-react";
import { faqs } from "../data/products";
export function PageHeading({ kicker, title, description }) {
  return (
    <div className="page-heading">
      <span className="breadcrumb">
        <Link to="/">Главная</Link> / {kicker}
      </span>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  );
}
export function SectionHeading({ title, subtitle, link }) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {link && (
        <Link className="text-link" to={link}>
          Смотреть все <ArrowRight size={19} />
        </Link>
      )}
    </div>
  );
}
export function Benefits() {
  return (
    <div className="benefits">
      <div>
        <Truck />
        <strong>Бесплатная доставка</strong>
        <small>Заказы от 5 000 ₽</small>
      </div>
      <div>
        <Package />
        <strong>Удобный самовывоз</strong>
        <small>Выберите при оформлении</small>
      </div>
      <div>
        <ShieldCheck />
        <strong>Понятный состав</strong>
        <small>Характеристики каждого товара</small>
      </div>
      <div>
        <Headphones />
        <strong>Помощь с выбором</strong>
        <small>Онлайн-консультант</small>
      </div>
    </div>
  );
}
export function FAQ() {
  return (
    <section className="section faq" id="faq">
      <SectionHeading title="Частые вопросы" />
      <div className="faq-list">
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>
              {question}
              <ChevronDown size={20} />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export function EmptyState({
  icon: Icon = Package,
  title,
  description,
  link = "/catalog",
  label = "В каталог",
}) {
  return (
    <div className="empty-state">
      <Icon size={48} />
      <h2>{title}</h2>
      <p>{description}</p>
      <Link className="btn primary" to={link}>
        {label}
        <ArrowRight size={18} />
      </Link>
    </div>
  );
}
export function Success({ children }) {
  return (
    <div className="success" role="status">
      <CheckCircle2 size={26} />
      <div>{children}</div>
    </div>
  );
}
