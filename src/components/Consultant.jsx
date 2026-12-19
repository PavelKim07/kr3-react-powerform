import { useState } from "react";
import { MessageCircle, X, Send, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
const answers = [
  [
    "Доставка",
    "Доставка в демо-магазине — 350 ₽, бесплатно от 5 000 ₽. Самовывоз бесплатный.",
  ],
  [
    "Выбор товара",
    "В каталоге можно сравнить состав, цену, формат и отзывы. По индивидуальным вопросам питания лучше обратиться к специалисту.",
  ],
  [
    "Оплата",
    "Это учебный магазин: заказ сохраняется в истории, реальная оплата не проводится.",
  ],
  [
    "Возврат",
    "В учебном магазине реальных покупок нет. Для проверки интерфейса можно отменить консультацию в личном кабинете.",
  ],
];
export default function Consultant() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Привет! Я виртуальный помощник POWERFORM. Чем могу помочь?",
    },
  ]);
  const send = (text) => {
    if (!text.trim()) return;
    const t = text.toLowerCase();
    const found =
      answers.find(([q]) => t.includes(q.toLowerCase().slice(0, 4))) ||
      (/цена|стоим|карт/.test(t) ? answers[2] : null);
    setMessages((prev) => [
      ...prev,
      { from: "user", text },
      {
        from: "bot",
        text: found
          ? found[1]
          : "Могу рассказать о доставке, оплате и выборе товаров. Для других вопросов запишитесь на демонстрационную консультацию.",
      },
    ]);
    setDraft("");
  };
  return (
    <>
      <button
        className="chat-launch"
        aria-label={open ? "Закрыть консультанта" : "Открыть консультанта"}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <MessageCircle />}
      </button>
      {open && (
        <aside className="chat-panel" aria-label="Онлайн-консультант">
          <div className="chat-head">
            <div>
              <strong>POWERFORM · помощник</strong>
              <small>Автоматический демо-чат</small>
            </div>
            <button
              className="icon-btn"
              onClick={() => setOpen(false)}
              aria-label="Закрыть чат"
            >
              <X />
            </button>
          </div>
          <div className="chat-messages" role="log">
            {messages.map((m, i) => (
              <div className={"message " + m.from} key={i}>
                {m.text}
              </div>
            ))}
          </div>
          <div className="chat-chips">
            {answers.map(([q]) => (
              <button key={q} onClick={() => send(q)}>
                {q}
              </button>
            ))}
          </div>
          <Link
            className="chat-book"
            to="/consultation"
            onClick={() => setOpen(false)}
          >
            Записаться на консультацию <ArrowRight size={16} />
          </Link>
          <form
            className="chat-input"
            onSubmit={(e) => {
              e.preventDefault();
              send(draft);
            }}
          >
            <input
              placeholder="Ваш вопрос…"
              aria-label="Ваш вопрос"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <button
              type="submit"
              className="icon-btn"
              aria-label="Отправить сообщение"
            >
              <Send size={20} />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
