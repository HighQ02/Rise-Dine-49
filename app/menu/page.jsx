import Navbar from "@/components/Navbar";
import MenuSection from "@/components/MenuSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Меню — Rise & Dine 49",
  description: "Полное меню Rise & Dine 49: кофе, выпечка, завтраки и горячие блюда.",
};

export default function MenuPage() {
  return (
    <main className="site-shell">
      <Navbar />
      <section className="menu-page-head">
        <div className="container">
          <span className="hand-label orange">02 — наше меню</span>
          <h1>БЕРИ<br /><span style={{color:"var(--blue)", textShadow:"4px 4px 0 var(--ink)"}}>ВКУСНЕЕ.</span></h1>
          <p>Выбирай любимое. Меню подгружается из Supabase и обновляется без перезагрузки.</p>
        </div>
      </section>
      <MenuSection />
      <Footer />
    </main>
  );
}
