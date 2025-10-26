import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const CarouselContainer = styled.div`
  width: 100%;
  max-width: 800px;
  margin: 40px auto;
  overflow: hidden;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  position: relative;
  margin-top:150px;
`;

const CarouselImage = styled.img`
  width: 100%;
  display: block;
  transition: opacity 1s ease-in-out;
  height: 300px; /* Fixed height for consistency */
  object-fit: cover; /* Cover the area */
`;

const DotContainer = styled.div`
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
`;

const Dot = styled.span`
  height: 10px;
  width: 10px;
  background-color: ${props => (props.active ? '#6f61c4' : '#bbb')};
  border-radius: 50%;
  display: inline-block;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #6f61c4;
  }
`;

function Carousel({ images, interval = 3000 }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex(prevIndex => (prevIndex + 1) % images.length);
    }, interval);
    return () => clearInterval(timer);
  }, [images.length, interval]);

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  return (
    <CarouselContainer>
      <CarouselImage src={images[currentIndex]} alt="Product" />
      <DotContainer>
        {images.map((_, index) => (
          <Dot
            key={index}
            active={index === currentIndex}
            onClick={() => handleDotClick(index)}
          />
        ))}
      </DotContainer>
    </CarouselContainer>
  );
}

export default Carousel;
