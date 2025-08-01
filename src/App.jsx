import React from "react";
import Header from "./components/Header";
import ImageCarousel from "./components/ImageCarousel";
import FormComponent from "./components/FormComponent";
import ImageCard from "./components/ImageCard";
import "./index.css";
import southIndian from "./assets/southindian.webp";
import food2 from "./assets/northindian.jpg";
import food3 from "./assets/healthyfood.webp";


const App = () => {
  return (
    <div className="app">
      <Header title="HOSTEL MESS MANAGEMENT" />

      <ImageCarousel />

      <div className="card-row">
        <ImageCard
          image={southIndian}
          title="South Indian Special"
          description="Tasty Dosas with chutney and sambar!"
        />
        <ImageCard
          image={food2}
          title="North Indian Delight"
          description="Chappathi served hot and fresh."
        />
        <ImageCard
          image={food3}
          title="Healthy Combo"
          description="Dal and salad for the health-conscious!"
        />
      </div>

      <FormComponent />
    </div>
  );
};

export default App;
