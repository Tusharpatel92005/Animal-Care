import React, { useEffect } from "react";
import "./home.css";
import heroImg from "../Components/Assets/hero-animal.png";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      navigate("/signup");
    }
  }, [navigate]);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>
            Welcome to <span>Animal Care</span>
          </h1>
          <p>
            Providing love, shelter, and medical care to every animal in need.  
            Join us in making the world a better place for our furry friends!
          </p>
          <div className="hero-buttons">
            <button
              className="btn-primary"
              onClick={() => navigate("/adopt")}
            >
              Adopt Now
            </button>
            <button
              className="btn-secondary"
              onClick={() => navigate("/learnmore")}
            >
              Learn More
            </button>
          </div>
        </div>
        <div className="hero-image">
          <img src={heroImg} alt="Animal Care" />
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <h2>
          Why Choose <span>Animal Care</span>?
        </h2>
        <p>
          We rescue and care for animals, offering adoption, medical treatment,
          and shelter facilities. Your support helps us provide a safe, happy
          life for countless animals.
        </p>
      </section>

      {/* Services Preview */}
      <section className="services-preview">
        <h2>Our Services</h2>
        <div className="services-grid">
          <div className="service-card">
            <h3>🐶 Adoption</h3>
            <p>Find your perfect companion and give them a loving home.</p>
          </div>
          <div className="service-card">
            <h3>💊 Medical Care</h3>
            <p>Advanced treatments and vaccinations for rescued animals.</p>
          </div>
          <div className="service-card">
            <h3>🚑 Rescue Operations</h3>
            <p>Helping abandoned or injured animals in critical conditions.</p>
          </div>
          <div className="service-card">
            <h3>🏠 Shelter</h3>
            <p>Providing food, comfort, and shelter to animals in need.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>What People Say</h2>
        <div className="testimonial-grid">
          <div className="testimonial-card">
            <p>
              “Adopting from Animal Care was the best decision ever! Our dog Max
              has brought so much joy to our family.”
            </p>
            <h4>- Priya, Mumbai</h4>
          </div>
          <div className="testimonial-card">
            <p>
              “They really care for animals. I volunteered here, and the love
              shown to every creature is heartwarming.”
            </p>
            <h4>- Ramesh, Pune</h4>
          </div>
        </div>
      </section>

      {/* How You Can Help */}
      <section className="help">
        <h2>How You Can Help</h2>
        <div className="help-options">
          <div className="help-card">🤝 Volunteer</div>
          <div className="help-card">💰 Donate</div>
          <div className="help-card">🏡 Foster</div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <h2>Stay Updated</h2>
        <p>Subscribe to our newsletter to get updates on rescues & adoptions.</p>
        <form className="newsletter-form">
          <input type="email" placeholder="Enter your email" required />
          <button type="submit" className="btn-primary">Subscribe</button>
        </form>
      </section>
    </div>
  );
};

export default Home;
