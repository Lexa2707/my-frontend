const ecosystemItems = [
  {
    icon: '🥗',
    title: 'iSalad',
    description: 'Мгновенная интеграция с салатом. Автоматическая синхронизация вкусов через AirTaste™.'
  },
  {
    icon: '🥒',
    title: 'CucumberLink',
    description: 'Беспроводное соединение с огурцами по протоколу VeggieConnect. Идеальная пара из коробки.'
  },
  {
    icon: '🧀',
    title: 'CheeseHub',
    description: 'Совместимость с моцареллой и 38 другими видами сыра. Поддержка CapreseMode™.'
  },
  {
    icon: '📱',
    title: 'TomatoApp',
    description: 'Отслеживайте спелость в приложении. Уведомления об идеальном моменте для употребления и рецепты от шеф-поваров.'
  }
];

function EcosystemCard({ icon, title, description }) {
  return (
    <article className="ecosystem-card">
      <div className="ecosystem-card__icon">{icon}</div>
      <h3 className="ecosystem-card__title">{title}</h3>
      <p className="ecosystem-card__description">{description}</p>
    </article>
  );
}

function Ecosystem() {
  return (
    <section className="ecosystem" id="ecosystem">
      <div className="container">
        <div className="section__header">
          <h2 className="section__title">Экосистема iTomato</h2>
          <p className="section__subtitle">Безупречная совместимость с вашими продуктами</p>
        </div>
        <div className="ecosystem__grid">
          {ecosystemItems.map((item, index) => (
            <EcosystemCard
              key={index}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Ecosystem;