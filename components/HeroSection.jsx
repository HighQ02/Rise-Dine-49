import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="reveal">
          <span className="hand-label cyan">КОФЕ • ЕДА • НАСТРОЕНИЕ</span>
          <h1>
            ПРОСТО
            <br />
            <span>ВКУСНО.</span>
          </h1>
          <p className="hero-lead">
            Забегай на кофе, оставайся ради еды. Rise & Dine 49 — яркое место
            для завтрака, обеда и маленьких пауз.
          </p>
          <div className="hero-actions">
            <Link href="/menu" className="btn-sketch primary">
              Что будем есть? <ArrowRight size={18} />
            </Link>
            <a href="#" target="_blank" rel="noreferrer" className="btn-sketch">
              <MapPin size={17} /> Где мы?
            </a>
          </div>
        </div>

        <div className="hero-art reveal">
          <div className="logo-sticker">
            <img src="/rise-dine.png" alt="Rise & Dine 49" />
          </div>
          <div className="hero-card one">GOOD MOOD ✦</div>
          <div className="hero-card two">#143 / YUMMY</div>
          <div className="hero-scribble one">this way →</div>
          <div className="hero-scribble two">ещё кусочек?</div>
        </div>
      </div>
    </section>
  );
}
