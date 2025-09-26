import React from "react";
import "./About.css";
import teamImg from "../Components/Assets/team.png";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();
  return (
    <div className="about-page">
      <h1 className="about-title">About Us</h1>
      <p className="about-subtitle">
        Dedicated to rescuing, treating, and finding homes for animals.
      </p>

      {/* Who We Are */}
      <section className="about-intro">
        <h2>Who We Are</h2>
        <p>
          We are a non-profit animal welfare organization committed to
          protecting and improving the lives of animals. Our journey began with
          a small group of passionate animal lovers, and today we operate
          across multiple cities, offering rescue, treatment, shelter, and
          adoption services.
        </p>
      </section>

      {/* Mission Section */}
      <section className="about-section">
        <div className="about-text">
          <h2>Our Mission</h2>
          <p>
            We believe every animal deserves love, care, and respect. Our team
            works tirelessly to rescue and rehabilitate animals in need while
            spreading awareness about responsible animal care in our community.
          </p>
        </div>
        <div className="about-image">
          <img src={teamImg} alt="Our Team" height={200} />
        </div>
      </section>

      {/* Vision & Values */}
      <section className="about-section reverse">
        <div className="about-image">
          <img
            src="https://cdn-icons-png.flaticon.com/512/616/616408.png"
            alt="Vision"
            height={200}
          />
        </div>
        <div className="about-text">
          <h2>Our Vision & Values</h2>
          <p>
            Our vision is to create a world where every animal is safe and
            cared for. We are guided by compassion, transparency, and community
            involvement in everything we do.
          </p>
          <ul>
            <li>🐾 Compassion for all living beings</li>
            <li>🌱 Sustainable and ethical practices</li>
            <li>🤝 Community-driven support</li>
          </ul>
        </div>
      </section>

      {/* Team Section */}
      <section className="about-team">
        <h2>Meet Our Team</h2>
        <p>
          Behind every rescue and adoption story is a dedicated team of
          veterinarians, volunteers, and supporters.
        </p>
        <div className="team-grid">
          <div className="team-card">
            <img src="https://i.pravatar.cc/150?img=5" alt="Member" />
            <h3>Dr. Priya Sharma</h3>
            <p>Chief Veterinarian</p>
          </div>
          <div className="team-card">
            <img src="https://i.pravatar.cc/150?img=10" alt="Member" />
            <h3>Rohit Mehta</h3>
            <p>Rescue Operations Head</p>
          </div>
          <div className="team-card">
            <img src="https://i.pravatar.cc/150?img=12" alt="Member" />
            <h3>Anjali Singh</h3>
            <p>Adoption Coordinator</p>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="about-impact">
        <h2>Our Impact</h2>
        <div className="impact-stats">
          <div className="impact-card">
            <h3>1,500+</h3>
            <p>Animals Rescued</p>
          </div>
          <div className="impact-card">
            <h3>800+</h3>
            <p>Successful Adoptions</p>
          </div>
          <div className="impact-card">
            <h3>300+</h3>
            <p>Volunteers</p>
          </div>
        </div>
      </section>

      {/* How You Can Help */}
      <section className="about-help">
        <h2>How You Can Help</h2>
        <div className="help-options">
          <div className="help-card">💚 Volunteer Your Time</div>
          <div className="help-card">🐶 Adopt a Pet</div>
          <div className="help-card">💰 Donate & Support</div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="about-contact">
        <h2>Get Involved</h2>
        <p>
          Join us in our mission to help animals. Whether you want to volunteer,
          donate, or adopt, every little effort counts toward making the world
          better for animals.
        </p>
        <button className="contact-btn" onClick={() => navigate("/contact")}>
          Contact Us
        </button>
      </section>
    </div>
  );
};

export default About;
