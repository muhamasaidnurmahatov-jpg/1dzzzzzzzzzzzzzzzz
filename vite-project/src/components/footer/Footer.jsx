import './Footer.module.scss';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__logo">FlowerShop</div>
        <nav className="footer__nav">
          <a href="#">Главная</a>
          <a href="#">Каталог</a>
          <a href="#">О нас</a>
          <a href="#">Контакты</a>
        </nav>
        <p className="footer__copy">
          © {new Date().getFullYear()} FlowerShop. Все права защищены.
        </p>
      </div>
    </footer>
  );
}
