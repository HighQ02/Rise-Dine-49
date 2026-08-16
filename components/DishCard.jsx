const CATEGORY_META = {
  breakfast: { label: "Завтрак", color: "var(--yellow)" },
  mains: { label: "Горячее", color: "var(--orange)" },
  bakery: { label: "Выпечка", color: "var(--cyan)" },
  coffee: { label: "Кофе", color: "var(--blue)" },
};

export default function DishCard({ dish }) {
  const meta = CATEGORY_META[dish.category] ?? { label: dish.category, color: "var(--cyan)" };
  return (
    <article className={`menu-card ${!dish.is_available ? "" : ""}`}>
      <div className="dish-image" style={{background:`linear-gradient(135deg, ${meta.color}, #fff)`}}>
        {dish.image_url ? <img src={dish.image_url} alt={dish.title} loading="lazy" /> : <div className="dish-placeholder">#143</div>}
        <span className="dish-tag">{meta.label}</span>
        {!dish.is_available && <span className="dish-unavailable">Нет в наличии</span>}
      </div>
      <div className="dish-body">
        <h3>{dish.title}</h3>
        {dish.description && <p>{dish.description}</p>}
        <div className="dish-footer">
          <span className="price-pill">{Number(dish.price).toLocaleString("ru-RU")} ₸</span>
          {!dish.is_available && <small>скоро снова</small>}
        </div>
      </div>
    </article>
  );
}
