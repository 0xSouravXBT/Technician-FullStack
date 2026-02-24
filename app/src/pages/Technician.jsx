import React, { useState } from "react";
import "./stylle.css"; // make sure path is correct

const Tech = () => {
  const technicians = [
    {
      name: "Rahul Sharma",
      skill: "AC Repair",
      experience: "5 Years",
      location: "Kolkata",
      rating: 4.8,
      available: true,
      img: "https://i.pravatar.cc/150?img=3"
    },
    {
      name: "Amit Das",
      skill: "Electrician",
      experience: "3 Years",
      location: "Barrackpore",
      rating: 4.5,
      available: false,
      img: "https://i.pravatar.cc/150?img=5"
    },
    {
      name: "Sanjay Kumar",
      skill: "Plumber",
      experience: "6 Years",
      location: "Kankinara",
      rating: 4.9,
      available: true,
      img: "https://i.pravatar.cc/150?img=8"
    },
    {
      name: "Rohit Singh",
      skill: "Computer Repair",
      experience: "6 Years",
      location: "Agarpara",
      rating: 4.7,
      available: false,
      img: "https://i.pravatar.cc/150?img=12"
    },
    {
      name: "Ashutosh",
      skill: "Wood Worker",
      experience: "6 Years",
      location: "NiT",
      rating: 4.4,
      available: true,
      img: "ashutosh.jpeg"
    }
  ];

  const [search, setSearch] = useState("");
  const [skillFilter, setSkillFilter] = useState("all");

  const filteredTechnicians = technicians.filter((t) =>
    (t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.skill.toLowerCase().includes(search.toLowerCase())) &&
    (skillFilter === "all" || t.skill === skillFilter)
  );

  return (
    <>
      <section className="tech-hero">
        <h1>Find Expert Technicians</h1>
        <p>Book verified professionals near you</p>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search technician or skill"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={skillFilter}
            onChange={(e) => setSkillFilter(e.target.value)}
          >
            <option value="all">All Services</option>
            <option value="AC Repair">AC Repair</option>
            <option value="Electrician">Electrician</option>
            <option value="Plumber">Plumber</option>
          </select>
        </div>
      </section>

      <section className="tech-wrapper">
        <div className="tech-grid">
          {filteredTechnicians.map((tech, index) => (
            <div className="tech-card" key={index}>
              <span
                className={`status-badge ${
                  tech.available ? "available" : "busy"
                }`}
              >
                {tech.available ? "Available" : "Busy"}
              </span>

              <img src={tech.img} alt={tech.name} />
              <h3>{tech.name}</h3>
              <div className="tech-skill">{tech.skill}</div>
              <div className="tech-meta">
                Experience: {tech.experience}
              </div>
              <div className="tech-meta">
                Location: {tech.location}
              </div>
              <div className="rating">⭐ {tech.rating}</div>

              <button className="assign-btn">Assign Job</button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Tech;