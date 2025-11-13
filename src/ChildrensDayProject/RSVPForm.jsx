import React from "react";

export default function RSVPForm() {
  const sectionStyle = {
    background: "linear-gradient(180deg, #ffe6f2 0%, #fff0fa 100%)",
    padding: "60px 20px",
    textAlign: "center",
    fontFamily: "'Comic Neue', 'Poppins', cursive",
    minHeight: "100vh",
  };

  const headingStyle = {
    fontSize: "36px",
    color: "#ff4fa3",
    marginBottom: "10px",
    textShadow: "2px 2px 0 #fff",
  };

  const subTextStyle = {
    color: "#666",
    fontSize: "18px",
    marginBottom: "40px",
  };

  const formWrapper = {
    display: "flex",
    justifyContent: "center",
  };

  const formStyle = {
    backgroundColor: "#fff",
    padding: "40px 35px",
    borderRadius: "30px",
    width: "420px",
    boxShadow: "0 12px 25px rgba(255, 105, 180, 0.3)",
    border: "4px solid #ffb6d9",
    transform: "rotate(-1.5deg)",
    position: "relative",
  };

  const bubbleStyle = {
    content: "''",
    position: "absolute",
    width: "40px",
    height: "40px",
    backgroundColor: "#ffb6d9",
    borderRadius: "50%",
    top: "-20px",
    right: "-20px",
    zIndex: 0,
  };

  const inputStyle = {
    padding: "14px 16px",
    border: "2px solid #ffd1e8",
    borderRadius: "15px",
    outline: "none",
    fontSize: "15px",
    fontFamily: "'Comic Neue', cursive",
    boxShadow: "inset 0 2px 5px rgba(255, 192, 203, 0.3)",
    transition: "0.3s",
  };

  const textareaStyle = {
    ...inputStyle,
    resize: "none",
    height: "90px",
  };

  const buttonStyle = {
    backgroundColor: "#ff66b2",
    color: "white",
    border: "none",
    padding: "14px",
    borderRadius: "20px",
    fontSize: "18px",
    fontWeight: "600",
    fontFamily: "'Comic Neue', cursive",
    cursor: "pointer",
    boxShadow: "0 5px 10px rgba(255, 105, 180, 0.4)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  };

  return (
    <section id="rsvp" style={sectionStyle}>
      <h3 style={headingStyle}>🎈 Register Your Child 🎨</h3>
      <p style={subTextStyle}>Limited seats — reserve a spot today!</p>

      <div style={formWrapper}>
        <form style={formStyle}>
          <div style={bubbleStyle}></div>
          <input style={inputStyle} placeholder="👩 Parent's name" />
          <br />
          <input style={inputStyle} placeholder="🧒 Child's name" />
          <br />
          <input style={inputStyle} placeholder="🎂 Age" />
          <br />
          <input style={inputStyle} placeholder="📞 Email / Phone" />
          <br />
          <textarea style={textareaStyle} placeholder="🧁 Any allergies or notes" />
          <br />
          <button
            type="button"
            style={buttonStyle}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.05)";
              e.target.style.boxShadow = "0 8px 15px rgba(255, 105, 180, 0.6)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "0 5px 10px rgba(255, 105, 180, 0.4)";
            }}
          >
            💌 Submit Registration
          </button>
        </form>
      </div>
    </section>
  );
}

// import React from "react";

// export default function RSVPForm() {
//   const sectionStyle = {
//     backgroundColor: "#ffe6f2", // 🎀 baby pink shade
//     padding: "60px 20px",
//     textAlign: "center",
//     fontFamily: "'Poppins', 'Comic Sans MS', cursive",
//   };

//   const headingStyle = {
//     fontSize: "30px",
//     color: "#ff4fa3",
//     marginBottom: "10px",
//   };

//   const subTextStyle = {
//     color: "#555",
//     fontSize: "16px",
//     marginBottom: "30px",
//   };

//   const formStyle = {
//     display: "flex",
//     flexDirection: "column",
//     gap: "15px",
//     maxWidth: "400px",
//     margin: "0 auto",
//     backgroundColor: "#fff",
//     padding: "30px 25px",
//     borderRadius: "20px",
//     boxShadow: "0 8px 20px rgba(255, 105, 180, 0.2)",
//     border: "3px dashed #ff9fcf", // 🎨 cartoon-like dashed border
//   };

//   const inputStyle = {
//     padding: "12px 14px",
//     border: "2px solid #ffb6d9",
//     borderRadius: "12px",
//     outline: "none",
//     fontSize: "15px",
//     transition: "0.3s",
//   };

//   const textareaStyle = {
//     ...inputStyle,
//     resize: "none",
//     height: "80px",
//   };

//   const buttonStyle = {
//     backgroundColor: "#ff66b2",
//     color: "white",
//     border: "none",
//     padding: "12px",
//     borderRadius: "15px",
//     fontSize: "16px",
//     fontWeight: "600",
//     cursor: "pointer",
//     boxShadow: "0 5px 10px rgba(255, 105, 180, 0.3)",
//     transition: "transform 0.2s ease, box-shadow 0.2s ease",
//   };

//   return (
//     <section id="rsvp" style={sectionStyle}>
//       <h3 style={headingStyle}>Register Your Child</h3>
//       <p style={subTextStyle}>Limited seats — reserve a spot today!</p>
//       <form style={formStyle}>
//         <input style={inputStyle} placeholder="Parent's name" />
//         <input style={inputStyle} placeholder="Child's name" />
//         <input style={inputStyle} placeholder="Age" />
//         <input style={inputStyle} placeholder="Email / Phone" />
//         <textarea style={textareaStyle} placeholder="Any allergies or notes" />
//         <button
//           type="button"
//           style={buttonStyle}
//           onMouseEnter={(e) => {
//             e.target.style.transform = "scale(1.05)";
//             e.target.style.boxShadow = "0 8px 15px rgba(255, 105, 180, 0.4)";
//           }}
//           onMouseLeave={(e) => {
//             e.target.style.transform = "scale(1)";
//             e.target.style.boxShadow = "0 5px 10px rgba(255, 105, 180, 0.3)";
//           }}
//         >
//           Submit Registration
//         </button>
//       </form>
//     </section>
//   );

