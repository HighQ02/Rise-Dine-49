export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-logo">Rise & Dine <span>49</span></div>
        <div className="footer-center">Сделано с любовью, едой и кофе ☕</div>
        <div className="footer-right">
          © {new Date().getFullYear()} Rise & Dine 49
          <a href="/admin">Вход для персонала</a>
        </div>
      </div>
    </footer>
  );
}
