import React from "react";

export default function Hero() {
  const heroSection = {
    width: "100%",
    height: "100vh", // full visible height of screen
    backgroundImage:
      "url('https://img.pikbest.com/background/20220119/children-27s-day-happy-61-color-cartoon-simple-children-27s-poster-background_6232771.jpg!bw700')", // replace with your image
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    textAlign: "center",
    position: "relative",
    marginTop: "0", // sits directly under header
  };

  const overlay = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.4)", // soft overlay for text visibility
    zIndex: 1,
  };

  const textBox = {
    zIndex: 2,
    maxWidth: "700px",
    padding: "20px",
  };

  const heading = {
    fontSize: "50px",
    fontWeight: "bold",
    marginBottom: "20px",
    fontFamily: "Poppins, sans-serif",
  };

  const subText = {
    fontSize: "20px",
    lineHeight: "1.5",
    fontFamily: "Poppins, sans-serif",
  };

  return (
    <section id="hero" style={heroSection}>
      <div style={overlay}></div>
      <div style={textBox}>
        <h1 style={heading}>Happy Children’s Day 🎈</h1>
        <p style={subText}>
          Celebrating joy, laughter, and the boundless imagination of every child.
        </p>
      </div>
    </section>
  );
}
