
import React from "react";

export default function Header() {
  return (
    <header style={styles.header}>
      <h2 style={styles.logo}>Little Dreamers — celebrating imagination and dreams 🌈</h2>
      <nav style={styles.nav}>
        <a href="#hero" style={styles.link}>Home</a>
        <a href="#activities" style={styles.link}>Activities</a>
        <a href="#gallery" style={styles.link}>Gallery</a> {/* 👈 This scrolls to gallery */}
        <a href="#rsvp" style={styles.link}>RSVP</a>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    backgroundColor: "#ff4fa3",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 999,
  },
  logo: {
    margin: 0,
    fontFamily: "'Poppins', sans-serif",
    fontSize: "32px", // increased size
    fontWeight: "700",
    color: "white", // stays white
    letterSpacing: "1px",
    
  },
  nav: {
    display: "flex",
    gap: "25px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "18px",
    fontWeight: "500",
    cursor: "pointer",
  },
};
