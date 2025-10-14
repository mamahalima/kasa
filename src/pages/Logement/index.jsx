
import React from 'react';
import { useParams} from 'react-router-dom';
import logements from '../../data/logements.json';
import Slides from '../../components/Slides';
import starFilled from '../../assets/star-filled.png';
import starEmpty from '../../assets/star-empty.png';
import '../../styles/components/_logement.scss';
import Collapse from '../../components/Collapse'; 
import NotFound from '../NotFound';

const Logement = () => {
  const { id } = useParams(); 

  const logement = logements.find((item) => item.id === id);

  if (!logement) {
    return <NotFound />;
  }
  const rating = logement.rating;
  
  return (
    <section className="logement">
      <Slides images={logement.pictures} />
      <div className="logement__global">
      <div className="section-title-location">
      <h1 className="logement__title">{logement.title}</h1>
      <p className="logement__location">{logement.location}</p>
      <ul className="slides__caption">
       {logement.tags.map((tag, index) => (
         <li key={index}>{tag}</li>
         ))}
       </ul>
      </div>
      <div className="logement__host-rating">
        <div className="host">
          <p className="host__name">{logement.host.name}</p>
          <img src={logement.host.picture} alt={logement.host.name} className="host__picture" />
        </div>
        <div className="rating">
          {[1, 2, 3, 4, 5].map((star) => (
            <img key={star} src={star <= rating ? starFilled : starEmpty} alt={star <= rating ? 'Étoile remplie' : 'Étoile vide'}className="star"/>
          ))}
        </div>
      </div>
      </div>
      <div className="collapse-group">
      <Collapse title="Description">
       <p>{logement.description}</p>
      </Collapse>
      <Collapse title="Équipements">
      <ul>
       {logement.equipments.map((item, index) => (
      <li key={index}>{item}</li>
      ))}
      </ul>
      </Collapse>
      </div>
    </section>
  );
};

export default Logement;
