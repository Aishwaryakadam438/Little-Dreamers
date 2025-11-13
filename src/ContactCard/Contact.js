import React from "react";

const ContentCard = ({ title, description, image }) => {
  return (
    <div style={styles.card}>
      <img src={image} alt={title} style={styles.image} />
      <div style={styles.content}>
        <h2 style={styles.title}>{title}</h2>
        <p style={styles.description}>{description}</p>
        <button style={styles.button}>Read More</button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    width: "300px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    margin: "20px",
    fontFamily: "Arial, sans-serif",
  },
  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  },
  content: {
    padding: "15px",
  },
  title: {
    fontSize: "20px",
    margin: "10px 0",
  },
  description: {
    fontSize: "14px",
    color: "#555",
  },
  button: {
    marginTop: "10px",
    padding: "8px 15px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#007BFF",
    color: "#fff",
    cursor: "pointer",
  },
};

export default ContentCard;






// import React, { useState } from "react";
//       import './Dashboard.css'

// const Dashboard = () => {
//   const [progress] = useState(655); // no need to use setProgress here

//   return (
//     <div className="p-6">
//       <h1 className="text-lg font-bold mb-4">
//         Hi Aishwarya 👋 Your progress so far
//       </h1>

//       {/* Progress Section */}
//       <div className="bg-white shadow-md rounded-lg p-6 mb-6">
//         <div className="flex justify-between items-center">
//           <p className="text-gray-600">
//             You have unlocked interest in Full Stack Web Development.
//           </p>
//           <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg">
//             {progress}/1200 Points
//           </span>
//         </div>

//         {/* Timeline */}
//         <div className="mt-6 relative">
//           <div className="h-2 bg-gray-200 rounded-lg">
//             <div
//               className="h-2 bg-green-500 rounded-lg"
//               style={{ width:'${(progress / 1200)* 100}%'}}>
//             </div>
//           </div>
//           <div className="flex justify-between text-sm mt-2 text-gray-500">
//             <span>Start</span>
//             <span>Dec 24, 2025</span>
//           </div>
//         </div>
//       </div>

//       {/* Cards Section */}
//       <div className="grid grid-cols-2 gap-6">
//         <div className="bg-white p-4 rounded-lg shadow-md">
//           <h3 className="font-semibold">Campus Drive - Arch</h3>
//           <p className="text-sm text-gray-600">Coming soon</p>
//         </div>
//         <div className="bg-white p-4 rounded-lg shadow-md">
//           <h3 className="font-semibold">Corporate Captain</h3>
//           <p className="text-sm text-gray-600">Register now</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;