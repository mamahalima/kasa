import { useState } from 'react';
import arrow from '../assets/arrow.svg'; 
import '../styles/components/_collapse.scss';

const Collapse = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleCollapse = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="collapse">
      <div className="collapse__header" onClick={toggleCollapse}>
        <h2>{title}</h2>
        <img src={arrow}alt="toggle"className={`collapse__icon ${isOpen ? 'rotate' : ''}`}/>
      </div>
      <div className={`collapse__content ${isOpen ? 'open' : ''}`}>
        {children}
      </div>
    </div>
  );
};

export default Collapse;
