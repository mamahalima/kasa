import React from 'react';
import proposImg from '../../assets/banner-propos.png';
import '../../styles/components/_propos.scss';
import data from '../../data/apropos.json';
import Collapse from '../../components/Collapse';

function APropos() {
  return (
    <div className="page-container">
      <section className="propos">
        <img src={proposImg} alt="Bannière à propos" className="propos__image" />
      </section>
      <section className="propos__collapses">
        {data.map((item, index) => (
          <Collapse key={index} title={item.title}>
            <p>{item.content}</p>
          </Collapse>
        ))}
      </section>
    </div>
  );
}
export default APropos;