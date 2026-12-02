const technologies = [
  {
    title: 'TomatoChip A15',
    description: 'Биологический процессор нового поколения сохраняет свежесть 21 день. На 60% эффективнее обычных помидоров.'
  },
  {
    title: 'JuicyCore™',
    description: 'Революционная технология распределения сока гарантирует идеальную сочность в каждом укусе. 256 слоев вкуса.'
  },
  {
    title: 'FreshKeep Ultra',
    description: 'Умная система контроля зрелости на уровне молекул. Помидор всегда идеален, от первого до последнего дня.'
  }
];

function TechnologyItem({ title, description }) {
  return (
    <div className="tech-item">
      <h3 className="tech-item__title">{title}</h3>
      <p className="tech-item__description">{description}</p>
    </div>
  );
}

function Technologies() {
  return (
    <section className="technologies" id="technologies">
      <div className="container tech__inner">
        <div className="tech__content">
          <h2 className="tech__title">Технологии будущего. Сегодня.</h2>
          <div className="tech__list">
            {technologies.map((tech, index) => (
              <TechnologyItem
                key={index}
                title={tech.title}
                description={tech.description}
              />
            ))}
          </div>
        </div>
        <div className="tech__image">
          <img src="/img/section.png" alt="JuicyCore — внутреннее строение iTomato" />
        </div>
      </div>
    </section>
  );
}

export default Technologies;