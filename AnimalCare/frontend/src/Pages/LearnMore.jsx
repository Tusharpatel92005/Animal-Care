import React from "react";
import "./learnmore.css";

const LearnMore = () => {
  return (
    <div className="learnmore-page">
      <h1>About <span>Animal Care</span></h1>
      <p className="intro-text">
        At <strong>Animal Care</strong>, we are dedicated to rescuing, protecting, and finding
        loving homes for animals in need. Our mission is to create a safer and
        kinder world for every creature.
      </p>

      <section className="info-section">
        <h2>Our Mission</h2>
        <p>
          Our mission is to provide shelter, medical treatment, and adoption services
          for abandoned or injured animals. Through community support and volunteer work,
          we help thousands of animals every year.
        </p>
      </section>

      <section className="info-section">
        <h2>How You Can Help</h2>
        <ul>
          <li>Adopt an animal and give them a loving home.</li>
          <li>Donate to support food, medical care, and shelter.</li>
          <li>Volunteer to help with rescue and care activities.</li>
        </ul>
      </section>

      <section className="info-section terms">
        <h2>Terms & Conditions</h2>
        <p>
          By using our services or adopting an animal from <strong>Animal Care</strong>, you agree to the
          following:
        </p>
        <ul>
          <li>All adoptions require a brief verification process.</li>
          <li>Animals adopted must receive proper care and regular medical check-ups.</li>
          <li>Adopted animals cannot be resold or abandoned.</li>
          <li>Any disputes regarding adoption will be handled under local laws.</li>
        </ul>
      </section>

      <p className="footer-note">
        Thank you for supporting <strong>Animal Care</strong>. Together, we can build a
        brighter future for our furry friends!
      </p>
    </div>
  );
};

export default LearnMore;
