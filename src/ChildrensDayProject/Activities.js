import React from "react";

const activities = [
  { title: "Art & Craft", desc: "Make-your-own masks & painting" },
  { title: "playing games", desc: "Stories that inspire courage" },
  { title: "Mini Science Lab", desc: "Safe experiments for curious minds" },
  { title: "Storytelling", desc: "Interactive story corners" },
  { title: "Dance & Music", desc: "Group performances & songs" },
  { title: "Games Arena", desc: "Fun games that build friendship" },
];

export default function Activities() {
  // 🩵 Section background color added here
  const sectionStyle = {
    textAlign: "center",
    padding: "60px 20px",
    backgroundColor: "#fff0f5", // 👈 soft pink (change as you like)
  };

  const headingStyle = {
    fontSize: "40px",
    color: "#ff4081",
    marginBottom: "50px",
    fontFamily: "Poppins, sans-serif",
  };

  const cardsStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "25px",
    justifyItems: "center",
  };

  const cardStyle = {
    backgroundColor: "#e9e6e6ff",
    borderRadius: "38px",
    padding: "20px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    width: "90%",
    maxWidth: "260px",
  };

  const titleStyle = {
    fontSize: "28px",
    fontWeight: "700",
    color: "#cb1d57ff",
    marginBottom: "10px",
    fontFamily: "'Comic Sans MS', 'Poppins', cursive",
  };

  const descStyle = {
    fontSize: "20px",
    color: "#444",
    lineHeight: "1.5",
  };


  return (
    <section id="activities" style={sectionStyle}>
      <h3 style={headingStyle}>Featured Activities</h3>
      <div style={cardsStyle}>
        {activities.map((a, i) => (
          <div
            key={i}
            style={{
              ...cardStyle,
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 8px 18px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "none";
              e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
            }}
          >
            <h4 style={titleStyle}>{a.title}</h4>
            <p style={descStyle}>{a.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}