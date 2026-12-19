import { useState, useEffect, useRef } from "react";
import { Star, X, ArrowRight, ArrowLeft } from "lucide-react";
import { products, productById } from "../data/products";
import { useShop } from "../context/ShopContext";
export function ReviewCard({ review: r }) {
  return (
    <article className="review-card">
      <div className="rating-stars">
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            size={17}
            fill={i < r.rating ? "currentColor" : "none"}
          />
        ))}
      </div>
      <p>«{r.text}»</p>
      <div className="review-author">
        <span className="avatar">{r.name[0].toUpperCase()}</span>
        <div>
          <strong>{r.name}</strong>
          <small>
            {productById(r.productId)?.name} · {r.date}
            {r.demo ? " · пример" : ""}
          </small>
        </div>
      </div>
    </article>
  );
}
export default function ReviewWizard({ productId, onClose }) {
  const { addReview, profile } = useShop();
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    productId: productId || products[0].id,
    rating: 5,
    name: profile?.name || "",
    text: "",
  });
  const dialog = useRef();
  const update = (key, v) => setData((p) => ({ ...p, [key]: v }));
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      className="modal"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
    >
      <div className="modal-head">
        <div>
          <span className="eyebrow">Шаг {step} из 3</span>
          <h2>Оставить отзыв</h2>
        </div>
        <button className="icon-btn" onClick={onClose} aria-label="Закрыть">
          <X />
        </button>
      </div>
      <div className="steps">
        {[1, 2, 3].map((n) => (
          <span key={n} className={n <= step ? "done" : ""} />
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (step < 3) setStep(step + 1);
          else {
            addReview({
              ...data,
              name: data.name.trim(),
              text: data.text.trim(),
            });
            onClose();
          }
        }}
      >
        {step === 1 && (
          <>
            <label>
              Товар
              <select
                value={data.productId}
                onChange={(e) => update("productId", e.target.value)}
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
            <p className="field-label">Ваша оценка</p>
            <div className="rating-picker">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  type="button"
                  aria-label={"Оценка " + n}
                  aria-pressed={data.rating === n}
                  key={n}
                  onClick={() => update("rating", n)}
                >
                  <Star
                    size={34}
                    fill={n <= data.rating ? "currentColor" : "none"}
                  />
                </button>
              ))}
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <label>
              Ваше имя или псевдоним
              <input
                required
                minLength={2}
                maxLength={40}
                value={data.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Ваше имя"
              />
            </label>
            <label>
              Отзыв
              <textarea
                required
                minLength={10}
                maxLength={500}
                rows={5}
                value={data.text}
                onChange={(e) => update("text", e.target.value)}
                placeholder="Расскажите о товаре…"
              />
            </label>
            <small className="muted">
              {data.text.length}/500 · только в вашем браузере
            </small>
          </>
        )}
        {step === 3 && (
          <>
            <p>Проверьте отзыв перед публикацией.</p>
            <ReviewCard
              review={{ ...data, date: new Date().toLocaleDateString("ru-RU") }}
            />
          </>
        )}
        <div className="modal-actions">
          {step > 1 && (
            <button
              type="button"
              className="btn secondary"
              onClick={() => setStep(step - 1)}
            >
              <ArrowLeft size={17} /> Назад
            </button>
          )}
          <button
            className="btn primary"
            disabled={
              step === 2 &&
              (data.name.trim().length < 2 || data.text.trim().length < 10)
            }
          >
            {step === 3 ? "Опубликовать" : "Далее"}
            <ArrowRight size={17} />
          </button>
        </div>
      </form>
    </dialog>
  );
}
