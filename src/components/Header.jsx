function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#" className="header__logo">iTomato</a>
        <nav className="header__nav">
          <ul className="nav__list">
            <li><a href="#hero">Главная</a></li>
            <li><a href="#features">Дизайн</a></li>
            <li><a href="#technologies">Технологии</a></li>
            <li><a href="#specifications">Характеристики</a></li>
            <li><a href="#ecosystem">Экосистема</a></li>
            <li><a href="#order">Заказать</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;