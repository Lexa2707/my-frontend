function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 className="hero__title">iTomato Pro</h1>
          <p className="hero__subtitle">Откусанный. Сочный. Легендарный.</p>
          <p className="hero__description">
            Представляем самый революционный помидор в истории. Каждый откус открывает новое измерение вкуса.
          </p>
          <p className="hero__price">От 89 999 ₽</p>
          <div className="hero__actions">
            <a href="#order" className="btn btn--primary">Купить сейчас</a>
            <a href="#features" className="btn btn--secondary">Узнать больше</a>
          </div>
        </div>
        <div className="hero__image">
          <img src="/img/hero.png" alt="iTomato Pro — революционный помидор" />
        </div>
      </div>
    </section>
  );
}

export default Hero;