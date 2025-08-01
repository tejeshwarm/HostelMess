import React, { useState } from "react";
import "../index.css";

const ImageCard = ({ image, title, description }) => {
  const [viewCount, setViewCount] = useState(0);

  const handleClick = () => {
    setViewCount(viewCount + 1);
    window.open(image, "_blank");
  };

  return (
    <div className="image-card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
      <button onClick={handleClick}>View Full Image</button>
      <p className="view-count">Viewed {viewCount} times</p>
    </div>
  );
};

export default ImageCard;
