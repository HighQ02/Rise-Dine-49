import { MapPin, Clock, Instagram, ArrowUpRight } from "lucide-react";

export default function LocationSection() {
  return (
    <>
      <section id="atmosphere" className="section">
        <div className="container">
          <span className="hand-label yellow">03 — атмосфера</span>
          <div className="intro-grid" style={{ marginTop: 55 }}>
            <div>
              <h2 className="section-title">
                ЗАХОДИ
                <br />
                <span>В ГОСТИ.</span>
              </h2>
            </div>
            <div className="intro-copy">
              <strong>
                Стикеры, яркие цвета и немного хаоса — ровно столько, сколько
                нужно хорошему месту.
              </strong>
              <p>
                А фотографии из соцсетей можно потом подставить сюда вместо
                декоративных карточек, чтобы сайт полностью повторял реальную
                атмосферу заведения.
              </p>
            </div>
          </div>
          <div className="gallery-grid">
            <div className="gallery-card">
              <small>COFFEE</small>
              <span>☕ КОФЕ</span>
            </div>
            <div className="gallery-card">
              <small>YUMMY</small>
              <span>🥐 ЕДА</span>
            </div>
            <div className="gallery-card">
              <small>#143</small>
              <span>✦ GOOD MOOD</span>
            </div>
          </div>
        </div>
      </section>

      <section id="location" className="section" style={{ paddingTop: 40 }}>
        <div className="container location-grid">
          <div className="location-copy">
            <span className="hand-label blue">04 — контакты</span>
            <h2>
              ЖДЁМ
              <br />
              <span>ТЕБЯ.</span>
            </h2>
            <div className="info-list">
              <div className="info-row">
                <span className="info-icon">
                  <MapPin size={19} />
                </span>
                <div>
                  <b>Где мы</b>
                  <p>Алматы · Rise & Dine 49</p>
                </div>
              </div>
              <div className="info-row">
                <span className="info-icon">
                  <Clock size={19} />
                </span>
                <div>
                  <b>Часы работы</b>
                  <p>Актуальное время смотрите в 2ГИС.</p>
                </div>
              </div>
              <div className="info-row">
                <span className="info-icon">
                  <Instagram size={19} />
                </span>
                <div>
                  <b>Instagram</b>
                  <a href="#" target="_blank" rel="noreferrer">
                    @Rise & Dine_49 ↗
                  </a>
                </div>
              </div>
            </div>
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              className="btn-sketch primary"
              style={{ marginTop: 30 }}
            >
              Открыть в 2ГИС <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="location-map">
            <div className="map-doodle">
              <div className="map-road road-a"></div>
              <div className="map-road road-b"></div>
              <div className="map-road road-c"></div>
              <div className="map-pin">✦</div>
              <div className="map-note">
                PROLUNCH
                <br />
                <span>#143</span>
              </div>
              <a
                href="#"
                target="_blank"
                rel="noreferrer"
                className="btn-sketch yellow"
              >
                Открыть карту ↗
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
