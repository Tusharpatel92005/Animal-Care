import React, { useState } from "react";
import "./adopt.css";

const Adopt = () => {
  const [animals] = useState([
    {
      id: 1,
      name: "Bruno",
      type: "Dog",
      age: "2 years",
      breed: "Labrador",
      img: "https://placedog.net/400/400?id=1",
    },
    {
      id: 2,
      name: "Mittens",
      type: "Cat",
      age: "1 year",
      breed: "Persian",
      img: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 3,
      name: "Snowy",
      type: "Rabbit",
      age: "6 months",
      breed: "Angora",
      img: "https://placebear.com/300/300",
    },
    {
      id: 4,
      name: "Max",
      type: "Dog",
      age: "3 years",
      breed: "German Shepherd",
      img: "https://placedog.net/300/300",
    },
  ]);

  const handleAdopt = (name) => {
    alert(`Thank you for choosing to adopt ${name}! We will contact you soon.`);
  };

  return (
    <div className="adopt-page">
      <h1>Adopt Your New Friend 🐾</h1>
      <p>These lovely animals are looking for a loving home. Adopt today!</p>
      <div className="animal-grid">
        {animals.map((animal) => (
          <div className="animal-card" key={animal.id}>
            <img src={animal.img} alt={animal.name} />
            <h3>{animal.name}</h3>
            <p>
              <strong>Type:</strong> {animal.type}
            </p>
            <p>
              <strong>Age:</strong> {animal.age}
            </p>
            <p>
              <strong>Breed:</strong> {animal.breed}
            </p>
            <button
              className="btn-adopt"
              onClick={() => handleAdopt(animal.name)}
            >
              Adopt
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Adopt;
