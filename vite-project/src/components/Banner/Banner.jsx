import './Banner.module.scss';

export default function Banner() {
  return (
    <section className="banner">
      <div className="banner__content">
        <h1 className="banner__title">Цветочная коллекция</h1>
        <p className="banner__subtitle">
          Самые свежие и красивые букеты для ваших близких
        </p>
        <button className="banner__btn">Заказать сейчас</button>
      </div>
    </section>
  );
}
