import React from "react";
import { Link } from 'react-router-dom';
import logements from "../data/logements.json";
import"../styles/components/_card.scss";

const Card = () => {
  return (
    <section className="cards-section">
      <div className="page-container">
        <div className="cards-container">
          {logements.map((logement) => (
            <Link
            to={`/logement/${logement.id}`}key={logement.id} className="card">
              <img src={logement.cover}  alt={logement.title}className="card-img" />
              <h2 className="card-title">{logement.title}</h2>
              </Link>
          ))}
        </div>
        </div>
    </section>
  );
};

export default Card;
