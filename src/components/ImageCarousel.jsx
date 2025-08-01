import React, { useState } from "react";
import "../index.css";

import food1 from "../assets/breakfast.webp";
import food2 from "../assets/image.png";
import food3 from "../assets/dinner.jpg";

const images = [
  { src: food1, caption: "Breakfast: Roast Dosa & Sambar" },
  { src: food2, caption: "Lunch: Veg Biryani & Raita" },
  { src: food3, caption: "Dinner: Chapati & Kurma" },
];

const ImageCarousel = () => {
  const [index, setIndex] = useState(0);

  const handleNext = () => setIndex((index + 1) % images.length);
  const handlePrev = () =>
    setIndex((index - 1 + images.length) % images.length);

  return (
    <div className="carousel">
      <button className="carousel-btn" onClick={handlePrev}>
        ⟵
      </button>
      <div className="carousel-image">
        <img src={images[index].src} alt="food" />
        <p className="caption">{images[index].caption}</p>
      </div>
      <button className="carousel-btn" onClick={handleNext}>
        ⟶
      </button>
    </div>
  );
};

export default ImageCarousel;
