import React, { useState } from 'react';
import '../styles/components/_slides.scss';
import arrowLeft from '../assets/arrow-left.png';
import arrowRight from '../assets/arrow-right.png';

const Slides = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalImages = images.length;

  if (!images || totalImages === 0) return null;

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalImages);
  };

  const goToPrev = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + totalImages) % totalImages
    );
  };

  return (
    <div className="slides">
      <img src={images[currentIndex]} alt={`Logement ${currentIndex + 1}`} className="slides__image" />
      {totalImages > 1 && (
        <>
  <button className="slides__arrow left" onClick={goToPrev}>
         <img src={arrowLeft} alt="Précédent" />
  </button>

  <button className="slides__arrow right" onClick={goToNext}>
    <img src={arrowRight} alt="Suivant" />
  </button>
  <div className="slides__counter">
    {currentIndex + 1} / {totalImages}
  </div>
        </>
      )}
    </div>
  );
};

export default Slides;
