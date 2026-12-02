function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__col">
          <h4 className="footer__title">О КОМПАНИИ</h4>
          <p className="footer__text">
            iTomato Inc. — мировой лидер в производстве революционных овощей премиум-класса с 2024 года.
          </p>
        </div>
        <div className="footer__col">
          <h4 className="footer__title">ПОДДЕРЖКА</h4>
          <ul className="footer__links">
            <li><a href="#">Гарантия свежести</a></li>
            <li><a href="#">Руководство по откусыванию</a></li>
            <li><a href="#">Рецепты от шефов</a></li>
          </ul>
        </div>
        <div className="footer__col">
          <h4 className="footer__title">КОНТАКТЫ</h4>
          <ul className="footer__links">
            <li><a href="tel:88005553535">8 (800) 555-35-35</a></li>
            <li><a href="mailto:info@itomato.ru">info@itomato.ru</a></li>
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">
          <p className="footer__copy">
            © 2024 iTomato Inc. Все помидоры защищены. Откусывайте с наслаждением.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;