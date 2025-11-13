import React, { useState } from "react";
export default function Gallery() {
  // 🩵 Replace these image paths with your own!
  // If your images are in public/images folder
  const images = [
    "https://media.istockphoto.com/id/507452263/photo/multi-ethnic-children-painting-bird-houses-outdoors.jpg?s=612x612&w=0&k=20&c=WY_jnNwwmT5QQ51TPK0C5vI5AfZKAG5yWVDb6n-IoCc=",
    "https://s3.us-west-2.amazonaws.com/g2k.orgg/wp-content/uploads/2021/04/13032833/AdobeStock_275761068-919x500.jpeg",
    "https://thumbs.dreamstime.com/b/let-s-dance-let-s-dance-children-teacher-preschool-157653481.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSru7Dr0hYvdHDkOnGnT3U1UfOLzFbUfrGYGw&s",
    "https://media.istockphoto.com/id/2184922177/photo/children-in-playroom-dance-with-scarves-in-their-hands.jpg?s=612x612&w=0&k=20&c=4LF9jM_CyBdFBnvMnFioa9UefQcsHCocLrJxDzbbQ-Q=",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE-YgDYZED4XbfdzRNomBJhpEph7ju5rea3Q&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0SU94pwoa8z6gk6BUfabUTiVYSxiX7KuaWlgLbkOcuMJNu-KDrIq2W3vgBz0hedI_E00&usqp=CAU",
    "https://images.tribuneindia.com/cms/gall_content/2019/11/2019_11$largeimg15_Friday_2019_073421655.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR7wOS7nBP-JzarA5xuvybvHOyxMtO90XF9HOLCrXWoifVzwD5PHPXNFwOjTp2DwG63aA&usqp=CAU",
    "https://www.kidzherald.com/wp-content/uploads/2024/10/F-5.webp",
    "https://media.gettyimages.com/id/1481973470/photo/dancing-in-a-circle.jpg?s=612x612&w=gi&k=20&c=-HMi86GWxSFi4WQcXfQzC47SYxul8aaaAjXm90Z50Po=",
    "https://media.gettyimages.com/id/1155294920/photo/little-ones-celebrate-ashadhi-ekadashi-with-bal-dindi.jpg?s=1024x1024&w=gi&k=20&c=rsd7TzMXYgVdUL4VXxUkV7cDNhBMMTg6CfKakaHPeiY=",
    "https://www.shutterstock.com/image-photo/young-kid-running-by-hitting-260nw-2154587801.jpg",
  "https://freepixel-prod.s3.amazonaws.com/preview/free-photos-back-to-school-painting-session-for-kids---a-group-of-young-children-in-a-classroom-setting-busy-cre-preview-1004217879.jpg",
"https://media.gettyimages.com/id/1185489500/photo/multi-ethnic-elementary-science-class-doing-experiments-stock-photo.jpg?s=612x612&w=gi&k=20&c=8Na2zedBClsqEtWQ2oqHKvbN-rvMyQsjROZQgqnELBA=",
];
const [selectedImg, setSelectedImg] = useState(null);

  // 🩵 Inline CSS styles
  const styles = {
    section: {
      textAlign: "center",
      padding: "40px 20px",
      backgroundColor: "#f7c7dfff",
    },
    heading: {
      fontSize: "40px",
      color: "#e967a8ff",
      fontFamily: "Poppins, sans-serif",
      marginBottom: "30px",
    },
    gallery: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "10px",
      justifyItems: "center",
    },
    img: {
      width: "100%",
      height: "200px",
      objectFit: "cover",
      borderRadius: "10px",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      cursor: "pointer",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    },
    overlay: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      backgroundColor: "rgba(0, 0, 0, 0.85)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000,
      cursor: "pointer",
    },
    fullscreenImg: {
      maxWidth: "90%",
      maxHeight: "90%",
      borderRadius: "12px",
      boxShadow: "0 0 20px rgba(255,255,255,0.3)",
      transition: "transform 0.3s ease",
    },
  };

  return (
    <section id="gallery" style={styles.section}>
      <h3 style={styles.heading}>Gallery</h3>
      <div style={styles.gallery}>
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`gallery ${i + 1}`}
            style={styles.img}
            onClick={() => setSelectedImg(src)}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          />
        ))}
      </div>

      {/* Fullscreen Overlay */}
      {selectedImg && (
        <div style={styles.overlay} onClick={() => setSelectedImg(null)}>
          <img
            src={selectedImg}
            alt="fullscreen"
            style={styles.fullscreenImg}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          />
        </div>
      )}
    </section>
  );
}
    
    // <section id="gallery" className="section">
    //   <h3>Gallery</h3>
    //   <div className="gallery">
    //     {images.map((src, i) => (
    //       <img key={i} src={src} alt={`gallery ${i + 1}`} />
    //     ))}
    //   </div>
    // </section>
//   );
// }

// import React from "react";
// export default function Gallery() {
//   return (
//     <section id="gallery" className="section">
//       <h3>Gallery</h3>
//       <div className="gallery">
//         {Array.from({ length: 8 }).map((_, i) => (
//           <img
//             key={i}
//             src={`https://picsum.photos/300/200?random=${i}`}
  
//             alt={`gallery ${i}`}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }
