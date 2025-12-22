import React, { useState, useEffect } from 'react';

const images = [
  'https://ik.imagekit.io/0vdiefqc4/demo.png',
  'https://ik.imagekit.io/0vdiefqc4/demo2.png',
  'https://ik.imagekit.io/0vdiefqc4/demo3.png?updatedAt=1766418050517',
];

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalSlides = images.length;
  const slideInterval = 3000; 

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSlides);
  };


  const goToSlide = (index: React.SetStateAction<number>) => {
    setCurrentIndex(index);
  };


  useEffect(() => {
    const intervalId = setInterval(nextSlide, slideInterval);


    return () => clearInterval(intervalId);
  }, [currentIndex]);

  return (
    <div className="reltive w-full overflow-hidden pt-20 h-[82vh] px-1 bg-black justify-center lg:hidden">
      {/* Image display */}
      <div className="slide-image" style={{ backgroundImage: `url(${images[currentIndex]})` }}>
      </div>

      {/* Dots navigation */}
      <div className="dots-container">
        {images.map((_, index) => (
          <span
            key={index}
            className={`dot ${currentIndex === index ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;
