import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Services.css";

// Importing 6 different icons
import vetIcon from "../Components/Assets/icon-vet-care.png";
import emergencyIcon from "../Components/Assets/icon-emergency.png";
import adoptionIcon from "../Components/Assets/icon-adoption.png";
import groomingIcon from "../Components/Assets/icon-grooming.png";
import nutritionIcon from "../Components/Assets/icon-nutrition.png";
import trainingIcon from "../Components/Assets/icon-training.png";

const Services = () => {
  const navigate = useNavigate();

  const allServices = [
    {
      id: 1,
      icon: vetIcon,
      title: "Veterinary Care",
      description: "Comprehensive health checkups, vaccinations, and treatments.",
      details:
        "Our veterinarians offer preventive care, emergency treatments, and specialized surgeries to keep your animals healthy and active.",
      duration: "30-60 mins",
      cost: "₹500 - ₹2000"
    },
    {
      id: 2,
      icon: emergencyIcon,
      title: "Emergency Services",
      description: "24/7 critical care for animals in urgent situations.",
      details:
        "Round-the-clock emergency services with expert doctors and advanced facilities for critical animal emergencies.",
      duration: "Immediate",
      cost: "Varies by case"
    },
    {
      id: 3,
      icon: adoptionIcon,
      title: "Adoption Support",
      description: "Helping you adopt and care for rescued animals.",
      details:
        "Get guidance for choosing the perfect companion along with starter kits and counseling to ensure proper care.",
      duration: "1-2 hrs",
      cost: "Free Support"
    },
    {
      id: 4,
      icon: groomingIcon,
      title: "Grooming & Hygiene",
      description: "Bathing, trimming, and dental cleaning for your pets.",
      details:
        "Professional grooming services to keep pets fresh, clean, and healthy, preventing skin and dental issues.",
      duration: "1-2 hrs",
      cost: "₹400 - ₹1200"
    },
    {
      id: 5,
      icon: nutritionIcon,
      title: "Nutrition Counseling",
      description: "Custom diet plans for your pets' health.",
      details:
        "Specialized diet plans for every pet to ensure proper nutrition and better immunity.",
      duration: "30 mins",
      cost: "₹300"
    },
    {
      id: 6,
      icon: trainingIcon,
      title: "Training & Behavior Support",
      description: "Expert guidance to help your pets adjust, learn, and thrive.",
      details:
        "Behavioral training and guidance to make your pets friendly, obedient, and happy in their environment.",
      duration: "Multiple Sessions",
      cost: "₹1000 onwards"
    },
  ];

  const [searchTerm, setSearchTerm] = useState("");

  const filteredServices = allServices.filter((service) =>
    service.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="services-page">
      {/* Hero Section */}
      <div className="services-hero">
        <h1>Our Services</h1>
        <p>Dedicated to providing top-notch care and support for every animal 🐾</p>
      </div>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="🔍 Search for a service..."
        className="service-search"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Services List */}
      <div className="services-container">
        {filteredServices.length > 0 ? (
          filteredServices.map((service) => (
            <div key={service.id} className="service-card">
              <img src={service.icon} alt={service.title} className="service-icon" />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-buttons">
                <button
                  className="btn-details"
                  onClick={() =>
                    navigate("/service-details", { state: { service } })
                  }
                >
                  Learn More
                </button>
                <h1></h1>
                <button
                  className="btn-book"
                  onClick={() =>
                    navigate("/service-details", { state: { service, bookNow: true } })
                  }
                >
                  Book Now
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-results">❌ No services found. Try another keyword.</p>
        )}
      </div>

      {/* Why Choose Us */}
      <div className="why-us">
        <h2>Why Choose Us?</h2>
        <ul>
          <li>✅ 24/7 Emergency Support</li>
          <li>✅ Certified Veterinarians</li>
          <li>✅ Affordable & Transparent Pricing</li>
          <li>✅ Over 500+ Happy Pet Parents</li>
        </ul>
      </div>
    </div>
  );
};

export default Services;
