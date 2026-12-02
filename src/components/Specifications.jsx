const specifications = [
  { label: 'Диаметр', value: '8.2 см', description: 'Идеальная сферическая форма' },
  { label: 'Вес', value: '180 г', description: 'Совершенный баланс' },
  { label: 'Калории', value: '18 ккал', description: 'На 100 грамм наслаждения' },
  { label: 'Содержание сока', value: '94.5%', description: 'Природная сочность' },
  { label: 'Ликопин', value: '2573 мкг', description: 'Мощный антиоксидант' },
  { label: 'Витамин C', value: '13.7 мг', description: 'Заряд здоровья' }
];

function SpecItem({ label, value, description }) {
  return (
    <div className="spec-item">
      <span className="spec-item__label">{label}</span>
      <span className="spec-item__value">{value}</span>
      <span className="spec-item__description">{description}</span>
    </div>
  );
}

function Specifications() {
  return (
    <section className="specifications" id="specifications">
      <div className="container">
        <div className="section__header">
          <h2 className="section__title">Характеристики</h2>
          <p className="section__subtitle">Впечатляющие параметры в каждом измерении</p>
        </div>
        <div className="specifications__grid">
          {specifications.map((spec, index) => (
            <SpecItem
              key={index}
              label={spec.label}
              value={spec.value}
              description={spec.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Specifications;