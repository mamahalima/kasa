import { Link, NavLink } from 'react-router-dom'
import logo from '../assets/logo.png';
import"../styles/layout/_header.scss";

function Header() {
    return (
      <header className="header">
        <div className="page-container">
        <div className="container header__wrapper">
          <img src={logo} alt="Logo Kasa" className="header__logo" />
          
          <nav className="header__nav">
            <NavLink to="/" className="header__link">Accueil</NavLink>
            <NavLink to="/a-propos" className="header__link">A propos</NavLink>
          </nav>
        </div>
        </div>
      </header>
    )
  }
  
  export default Header