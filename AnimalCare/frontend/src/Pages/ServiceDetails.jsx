import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./ServiceDetails.css";
import api from "../utils/api"; // Axios instance with baseURL

const ServiceDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { service, bookNow } = location.state || {};

  const [form, setForm] = useState({
    customerName: "",
    email: "",
    phone: "",
    petName: "",
    petType: "",
    date: "",
    time: "",
  });

  const [loading, setLoading] = useState(false);

  if (!service) return <p>Service not found!</p>;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBooking = async (e) => {
    e.preventDefault();

    const now = new Date();
    const selectedDateTime = new Date(`${form.date}T${form.time}`);
    if (selectedDateTime <= now) {
      alert("Please select a future date and time.");
      return;
    }

    setLoading(true);
    try {
      await api.post("/bookings", {
        serviceId: service.id,
        serviceTitle: service.title,
        ...form,
      });
      alert("Booking successful! Details sent to your email.");
      navigate("/"); // Redirect after booking
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    } finally {
      setLoading(false);
    }
  };

  // Extra details for each service
  const serviceExtraDetails = {
    1: {
      overview: "Comprehensive veterinary care for your pets.",
      included: "Vaccinations, check-ups, preventive care, minor surgeries.",
      suitableFor: "All pets including dogs, cats, and small mammals.",
      doctor: "Dr. Priya Sharma, Senior Veterinarian",
    },
    2: {
      overview: "24/7 emergency services for critical situations.",
      included: "Immediate care, life-saving treatments, emergency surgeries.",
      suitableFor: "Pets in urgent health conditions.",
      doctor: "Dr. Raj Mehta, Emergency Specialist",
    },
    3: {
      overview: "Helping you adopt and care for rescued animals.",
      included: "Adoption counseling, starter kits, post-adoption guidance.",
      suitableFor: "Families or individuals looking for a new pet.",
      doctor: "Adoption Specialist Team",
    },
    4: {
      overview: "Professional grooming and hygiene services.",
      included: "Bathing, hair trimming, nail clipping, dental cleaning.",
      suitableFor: "All pet types needing grooming.",
      doctor: "Certified Pet Grooming Experts",
    },
    5: {
      overview: "Custom nutrition plans for pets.",
      included: "Diet consultation, weight management, immune support.",
      suitableFor: "Pets with dietary requirements.",
      doctor: "Nutritionist: Anjali Verma",
    },
    6: {
      overview: "Behavioral training and guidance for pets.",
      included: "Obedience training, socialization, behavior correction.",
      suitableFor: "Pets with behavioral challenges.",
      doctor: "Trainer: Rahul Joshi",
    },
  };

  const extra = serviceExtraDetails[service.id];

  return (
    <div className="service-details-card">
      <h2 className="service-title">{service.title}</h2>
      <p className="service-overview">{extra.overview}</p>

      <div className="service-info-grid">
        <div>
          <strong>Duration:</strong> {service.duration}
        </div>
        <div>
          <strong>Cost:</strong> {service.cost}
        </div>
        <div>
          <strong>Expert:</strong> {extra.doctor}
        </div>
        <div>
          <strong>Suitable For:</strong> {extra.suitableFor}
        </div>
        <div className="full-width">
          <strong>Included:</strong> {extra.included}
        </div>
        <div className="full-width">
          <strong>Details:</strong> {service.details}
        </div>
      </div>

      {bookNow && (
        <>
          {/* Back button on Book Now page */}
          <button onClick={() => navigate(-1)} className="btn-back">
            ⬅ Back
          </button>

          <form className="service-details-form" onSubmit={handleBooking}>
            <h3>Book This Service</h3>

            <input
              type="text"
              name="customerName"
              placeholder="Your Name"
              value={form.customerName}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="petName"
              placeholder="Pet Name"
              value={form.petName}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="petType"
              placeholder="Pet Type (Dog, Cat...)"
              value={form.petType}
              onChange={handleChange}
              required
            />
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              min={new Date().toISOString().split("T")[0]}
              required
            />
            <input
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Booking..." : "Confirm Booking"}
            </button>
          </form>
        </>
      )}

      {!bookNow && (
        <button onClick={() => navigate(-1)} className="btn-back">
          ⬅ Back
        </button>
      )}
    </div>
  );
};

export default ServiceDetails;
