const pricingPlans = [
  {
    name: 'iTomato',
    price: '89 999',
    popular: false,
    features: [
      'Диаметр 7.5 см',
      'TomatoChip A14',
      '10 дней свежести',
      'Классический красный'
    ]
  },
  {
    name: 'iTomato Pro',
    price: '129 999',
    popular: true,
    features: [
      'Увеличенный диаметр 8.2 см',
      'TomatoChip A15',
      '21 день свежести',
      'Премиум алый цвет',
      'JuicyCore™'
    ]
  },
  {
    name: 'iTomato Max',
    price: '179 999',
    popular: false,
    features: [
      'Максимальный диаметр 9.5 см',
      'TomatoChip A15 Pro',
      '30 дней свежести',
      'Титановый красный цвет',
      'JuicyCore™ Pro',
      'FreshKeep Ultra Max'
    ]
  }
];

function PricingCard({ name, price, popular, features }) {
  return (
    <article className={`pricing-card ${popular ? 'pricing-card--popular' : ''}`}>
      {popular && <span className="pricing-badge">Популярный</span>}
      <h3 className="pricing-card__title">{name}</h3>
      <div className="pricing-card__icon">🍅</div>
      <p className="pricing-card__price">{price}<span className="pricing-currency">₽</span></p>
      <ul className="pricing-card__features">
        {features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
      <a href="#order" className="btn btn--primary">Купить</a>
    </article>
  );
}

function Pricing() {
  return (
    <section className="pricing">
      <div className="container">
        <div className="section__header">
          <h2 className="section__title">Выберите свой iTomato</h2>
        </div>
        <div className="pricing__grid">
          {pricingPlans.map((plan, index) => (
            <PricingCard
              key={index}
              name={plan.name}
              price={plan.price}
              popular={plan.popular}
              features={plan.features}
            />
          ))}
        </div>
        <p className="pricing-note">
          * Доставка в термоконтейнере бесплатно. Гарантия спелости или возврат денег.
        </p>
      </div>
    </section>
  );
}

export default Pricing;