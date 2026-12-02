import { useState } from 'react';

function OrderForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    model: '',
    comment: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Данные заказа:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="order" id="order">
      <div className="container">
        <div className="section__header">
          <h2 className="section__title">Оформите заказ</h2>
          <p className="section__subtitle">
            Заполните форму и наш менеджер свяжется с вами в ближайшее время
          </p>
        </div>
        <form className="order__form" onSubmit={handleSubmit}>
          <div className="order__row">
            <div className="order__field">
              <label htmlFor="name" className="order__label">
                Имя <span className="order__required">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="order__input"
                placeholder="Введите ваше имя"
              />
            </div>
            <div className="order__field">
              <label htmlFor="phone" className="order__label">
                Телефон <span className="order__required">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="order__input"
                placeholder="+7 (999) 123-45-67"
              />
            </div>
          </div>
          <div className="order__row">
            <div className="order__field">
              <label htmlFor="email" className="order__label">
                Email <span className="order__required">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="order__input"
                placeholder="example@mail.com"
              />
            </div>
            <div className="order__field">
              <label htmlFor="model" className="order__label">
                Модель <span className="order__required">*</span>
              </label>
              <select
                id="model"
                name="model"
                value={formData.model}
                onChange={handleChange}
                required
                className="order__input order__select"
              >
                <option value="">Выберите модель</option>
                <option value="itomato">iTomato — 89 999 ₽</option>
                <option value="itomato-pro">iTomato Pro — 129 999 ₽</option>
                <option value="itomato-max">iTomato Max — 179 999 ₽</option>
              </select>
            </div>
          </div>
          <div className="order__field order__field--full">
            <label htmlFor="comment" className="order__label">Комментарий</label>
            <textarea
              id="comment"
              name="comment"
              value={formData.comment}
              onChange={handleChange}
              rows="4"
              className="order__input order__textarea"
              placeholder="Укажите вопросы или пожелания (необязательно)"
            />
          </div>
          <button type="submit" className="btn btn--primary btn--full">
            Отправить заказ
          </button>
          {submitted && (
            <div className="success-message">
              ✓ Заказ успешно отправлен! Мы свяжемся с вами в ближайшее время.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

export default OrderForm;