import React from "react";

export default function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(135deg, #ffe6f2, #d6f5d6)", // baby pink + light green gradient
        padding: "25px 15px",
        textAlign: "center",
        color: "#333",
        fontFamily: "'Poppins', sans-serif",
        fontSize: "15px",
        marginTop: "40px",
        borderTop: "3px solid #ffb6c1",
        borderRadius: "20px 20px 0 0",
        boxShadow: "0 -2px 10px rgba(0, 0, 0, 0.1)",
      }}
    >
      <p style={{ margin: "5px 0", fontWeight: "500" }}>
        🎉 Hosted by <strong>City Youth Club</strong> • All children are welcome
      </p>

      <p style={{ margin: "5px 0" }}>© 2025 Children's Day Fest</p>

      <p style={{ margin: "5px 0", fontWeight: "bold", color: "#ff4fa3" }}>
        by Aishwarya Kadam 🌸
      </p>

      <p style={{ marginTop: "10px" }}>
        📸 Connect with us on{" "}
        <a
          href="https://www.instagram.com/aishu_kadam3104"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: "#00994d", // light green
            fontWeight: "600",
            textDecoration: "none",
          }}
        >
          Instagram
        </a>
      </p>
    </footer>
  );
}


// import React from "react";

// export default function Footer() {
//   return (
//     <footer>
//       <p>Hosted by City Youth Club • All children are welcome</p>
//       <p>© 2025 Children's Day Fest</p>
//       <p>by Aishwarya Kadam</p>
//     </footer>
//   );
// }
