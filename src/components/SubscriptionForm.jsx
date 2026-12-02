import { useState } from 'react';

function SubscriptionForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subType: '',
    agree: false
  });

  const [submitted, setSubmitted] = useState(false);
  const [outputData, setOutputData] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const typeLabels = {
      'weekly': 'Еженедельные новости',
      'promo': 'Акции и скидки',
      'recipes': 'Рецепты от шефов',
      'new': 'Новые модели'
    };

    const data = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone || 'Не указан',
      type: typeLabels[formData.subType] || formData.subType,
      agree: formData.agree,
      timestamp: new Date().toLocaleString('ru-RU')
    };

    setOutputData(data);
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', subType: '', agree: false });
  };

  return (
    <section className="subscription" id="subscription">
      <div className="container">
        <div className="section__header">
          <h2 className="section__title">Подпишитесь на новости iTomato</h2>
          <p className="section__subtitle">
            Получайте информацию о новых сортах, акциях и рецептах от шеф-поваров
          </p>
        </div>
        <form className="subscription__form" onSubmit={handleSubmit}>
          <div className="subscription__row">
            <div className="subscription__field">
              <label htmlFor="subName" className="subscription__label">
                Ваше имя <span className="subscription__required">*</span>
              </label>
              <input
                type="text"
                id="subName"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="subscription__input"
                placeholder="Как к вам обращаться?"
              />
            </div>
            <div className="subscription__field">
              <label htmlFor="subEmail" className="subscription__label">
                Email <span className="subscription__required">*</span>
              </label>
              <input
                type="email"
                id="subEmail"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="subscription__input"
                placeholder="your@email.com"
              />
            </div>
          </div>
          <div className="subscription__row">
            <div className="subscription__field">
              <label htmlFor="subPhone" className="subscription__label">Телефон</label>
              <input
                type="tel"
                id="subPhone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="subscription__input"
                placeholder="+7 (___) ___-__-__"
              />
            </div>
            <div className="subscription__field">
              <label htmlFor="subType" className="subscription__label">
                Тип подписки <span className="subscription__required">*</span>
              </label>
              <select
                id="subType"
                name="subType"
                value={formData.subType}
                onChange={handleChange}
                required
                className="subscription__input subscription__select"
              >
                <option value="">— Выберите тип —</option>
                <option value="weekly">Еженедельные новости</option>
                <option value="promo">Акции и скидки</option>
                <option value="recipes">Рецепты от шефов</option>
                <option value="new">Новые модели</option>
              </select>
            </div>
          </div>
          <div className="subscription__field subscription__field--full">
            <label className="subscription__checkbox-label">
              <input
                type="checkbox"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
                required
              />
              <span>
                Я согласен на обработку персональных данных и получение рассылки{' '}
                <span className="subscription__required">*</span>
              </span>
            </label>
          </div>
          <button type="submit" className="btn btn--primary btn--full">
            Подписаться
          </button>
        </form>

        {outputData && (
          <div className="form-output">
            <h3 className="form-output__title">✓ Вы успешно подписались!</h3>
            <div className="form-output__content">
              <div className="form-output__item">
                <strong>Имя:</strong>
                <span>{outputData.name}</span>
              </div>
              <div className="form-output__item">
                <strong>Email:</strong>
                <span>{outputData.email}</span>
              </div>
              <div className="form-output__item">
                <strong>Телефон:</strong>
                <span>{outputData.phone}</span>
              </div>
              <div className="form-output__item">
                <strong>Тип подписки:</strong>
                <span>{outputData.type}</span>
              </div>
              <div className="form-output__item">
                <strong>Согласие на обработку данных:</strong>
                <span>{outputData.agree ? 'Да' : 'Нет'}</span>
              </div>
              <div className="form-output__item">
                <strong>Дата подписки:</strong>
                <span>{outputData.timestamp}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default SubscriptionForm;