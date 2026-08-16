import { Coffee, Croissant, ChefHat } from "lucide-react";

const FEATURES = [
  {
    icon: Coffee,
    title: "КОФЕ",
    description:
      "Кофейная классика для утра, встречи или момента, когда нужен ещё один кофе.",
  },
  {
    icon: Croissant,
    title: "ВЫПЕЧКА",
    description:
      "Хрустящее, сладкое и то самое, которое хочется взять с собой ещё до первого укуса.",
  },
  {
    icon: ChefHat,
    title: "ЕДА",
    description:
      "Завтраки, горячие блюда и десерты — выбирай по настроению, а не по расписанию.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="intro-grid">
          <div>
            <span className="hand-label blue">01 — о нас</span>
            <h2 className="section-title">
              НЕ ПРОСТО
              <br />
              <span>КОФЕЙНЯ.</span>
            </h2>
          </div>
          <div className="intro-copy">
            <strong>
              Место, где можно быстро взять кофе — и внезапно остаться подольше.
            </strong>
            <p>
              Мы собрали в одном месте то, что делает обычный день немного
              приятнее: еду, кофе, яркие детали и атмосферу без лишней
              серьёзности.
            </p>
            <div className="stats">
              <div className="stat">
                <b>49</b>
                <small>вайб</small>
              </div>
              <div className="stat">
                <b>☕</b>
                <small>кофе</small>
              </div>
              <div className="stat">
                <b>∞</b>
                <small>вкусно</small>
              </div>
            </div>
          </div>
        </div>

        <div className="feature-grid">
          {FEATURES.map(({ icon: Icon, title, description }, index) => (
            <article className="feature-card" key={title}>
              <span className="feature-number">0{index + 1}</span>
              <div className="feature-icon">
                <Icon size={28} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
