const features = [
  {
    icon: '✨',
    title: 'Безупречная сфера',
    description: 'Идеальная округлая форма, созданная природой и усовершенствованная нашими инженерами. 12 000 часов тестирования эргономики.'
  },
  {
    icon: '💎',
    title: 'Глянцевое покрытие',
    description: 'Сверкающая кожица с естественным блеском. Защита от повреждений на клеточном уровне с технологией SkinGuard™.'
  },
  {
    icon: '🎨',
    title: 'Огненный красный',
    description: 'Насыщенный алый оттенок по технологии True Tone Red™. Каждый помидор проходит цветовую калибровку в 256 точках.'
  }
];

function FeatureCard({ icon, title, description }) {
  return (
    <article className="feature-card">
      <div className="feature-card__icon">{icon}</div>
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__description">{description}</p>
    </article>
  );
}

function Features() {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section__header">
          <h2 className="section__title">Дизайн, который восхищает</h2>
          <p className="section__subtitle">Совершенство в каждой грани</p>
        </div>
        <div className="features__grid">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;