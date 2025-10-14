import React from 'react';
import '../styles/layout/_footer.scss';
import logofooter from '../assets/logo-footer.png';

function Footer() {
    return (
      <footer className="footer">
        <div className="footer__container">
        <img src={logofooter} alt="Logo Kasa" className="footer__logo" />
          <p className="footer__text">© 2020 Kasa. All rights reserved</p>
        </div>
      </footer>
    );
  }
  
  export default Footer;
  
  
  
  