import React, { useState } from "react";
import { FaPhoneAlt, FaGlobe, FaStar, FaCopy, FaMapMarkerAlt } from "react-icons/fa";
import "./Emergency.css";

// Contacts grouped by category
const contactCategories = {
  Government: [
    {
      name: "Forest Department Helpline (India)",
      phone: ["1926"],
      description: "Official helpline for wildlife-related emergencies.",
    },
    {
      name: "Wildlife Crime Control Bureau (WCCB)",
      phone: ["+91-11-26182484"],
      description: "Report wildlife crimes and illegal animal trade.",
    },
    {
      name: "Animal Welfare Board of India (AWBI)",
      phone: ["0129-2555700", "+91-9650609880"],
      email: "support-awbi@gov.in",
      website: "https://awbi.gov.in",
      description: "National authority for animal welfare and emergency support.",
    },
  ],
  NGOs: [
    {
      name: "Wildlife SOS",
      phone: ["+91-9917109666"],
      website: "https://wildlifesos.org",
      description: "Wildlife rescue and rehabilitation services across India.",
    },
    {
      name: "Resq Charitable Trust (Pune)",
      phone: ["+91-9822300899"],
      description: "24x7 rescue and rehabilitation for injured animals.",
    },
    {
      name: "Madras Crocodile Bank Trust (Chennai)",
      phone: ["+91-4427442491"],
      description: "Specialized reptile conservation and rescue.",
    },
    {
      name: "PETA India",
      phone: ["022-40727382", "98201-22602"],
      website: "https://www.petaindia.com",
      description: "Support for injured animals, cruelty cases, and emergencies.",
    },
    {
      name: "Sanctuary Nature Foundation (Mumbai)",
      phone: ["+91-22-22029732"],
      website: "https://sanctuarynaturefoundation.org",
      description: "NGO promoting wildlife protection, conservation awareness, and rescues.",
    },
    {
      name: "Wildlife Trust of India (Noida)",
      phone: ["+91-120-4143900"],
      website: "https://www.wti.org.in",
      description: "Dedicated to wildlife rescue, conservation, and conflict mitigation.",
    },
  ],
  "Bird Rescue": [
    {
      name: "Delhi Bird Helpline",
      phone: ["+91-9810029698"],
      description: "Emergency bird rescue and care in Delhi NCR.",
    },
    {
      name: "Avian & Exotic Animal Clinic (Mumbai)",
      phone: ["+91-22-24320757"],
      description: "Specialized care for birds and exotic pets.",
    },
    {
      name: "Karuna Bird Helpline (Ahmedabad)",
      phone: ["+91-9825466669"],
      description: "Rescue of injured and trapped birds during kite festivals.",
    },
  ],
  "Local Animal Welfare": [
    {
      name: "Blue Cross of India (Chennai)",
      phone: ["+91-44-46274999", "+91-44-22300666"],
      website: "https://bluecrossofindia.org",
      description: "Emergency rescues, shelter, and treatment for animals.",
    },
    {
      name: "People for Animals (PFA)",
      phone: ["+91-11-23719293"],
      description: "India’s largest animal welfare organization.",
    },
    {
      name: "FIAPO (Federation of Indian Animal Protection Orgs)",
      phone: ["+91-11-47504664"],
      website: "https://fiapo.org",
      description: "Animal rights support and emergency guidance.",
    },
  ],
  Veterinary: [
    {
      name: "Indian Veterinary Research Institute (IVRI)",
      phone: ["+91-581-2300096"],
      description: "Veterinary emergencies, research, and guidance.",
    },
    {
      name: "Tamil Nadu Veterinary & Animal Sciences University (TANUVAS)",
      phone: ["+91-44-25551586"],
      website: "https://tanuvas.ac.in",
      description: "Veterinary emergency care and academic support.",
    },
    {
      name: "Bombay Veterinary College (Mumbai)",
      phone: ["+91-22-24137518"],
      description: "Veterinary treatment and emergency guidance.",
    },
  ],
};

// Flatten all contacts for searching
const allContacts = Object.values(contactCategories).flat();

const Emergency = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const copyToClipboard = (number) => {
    navigator.clipboard.writeText(number);
    alert(`Copied: ${number}`);
  };

  const card = (c, highlighted = false) => (
    <div key={c.name} className={`card ${highlighted ? "critical" : ""}`}>
      <h3>{highlighted && <FaStar />} {c.name}</h3>
      <p>{c.description}</p>

      {c.phone && c.phone.map(p => (
        <div key={p} className="contact-line">
          <FaPhoneAlt /> <a href={`tel:${p}`}>{p}</a>
          <button className="btn-action" onClick={() => copyToClipboard(p)}>
            <FaCopy /> Copy
          </button>
        </div>
      ))}

      {c.email && (
        <p>📧 <a href={`mailto:${c.email}`}>{c.email}</a></p>
      )}

      <div className="card-actions">
        {c.website && (
          <a href={c.website} target="_blank" rel="noopener noreferrer" className="btn-action">
            <FaGlobe /> Website
          </a>
        )}
        <a
          href={`https://www.google.com/maps/search/${encodeURIComponent(c.name)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-action"
        >
          <FaMapMarkerAlt /> Directions
        </a>
      </div>
    </div>
  );

  // Filter search across all contacts
  const filtered = allContacts.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (c.description && c.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="emergency-wrapper">
      <h1>🐾 Emergency Wildlife Rescue Contacts</h1>
      <p>Quick access to verified government and NGO contacts across India.</p>

      {/* Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name or description..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Show search results OR grouped categories */}
      {searchTerm ? (
        <div className="cards">
          {filtered.length > 0 ? filtered.map(c => card(c)) : <p>No results found.</p>}
        </div>
      ) : (
        Object.entries(contactCategories).map(([category, contacts]) => (
          <section key={category}>
            <h2>{category}</h2>
            <div className="cards">
              {contacts.map(c => card(c))}
            </div>
          </section>
        ))
      )}
    </div>
  );
};

export default Emergency;
