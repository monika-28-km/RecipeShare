export default function About() {
  const highlights = [
    {
      title: "Explore Global Cuisines",
      img: "https://t3.ftcdn.net/jpg/05/94/82/16/360_F_594821637_Rzb8t6sMmPQBylvBX1Kme9sgB0pcoeyi.jpg",
      desc: "Discover recipes from every corner of the world – from Italian pastas to spicy Indian curries."
    },
    {
      title: "Share Your Creations",
      img: "https://images.unsplash.com/photo-1512058564366-18510be2db19",
      desc: "Upload your own dishes, inspire others, and become part of a growing food community."
    },
    {
      title: "Cook with Confidence",
      img: "https://images.squarespace-cdn.com/content/v1/597851df17bffcf871731006/451dc05d-643e-48e6-97c6-3254909a3a21/cook+instinct.jpg",
      desc: "Step-by-step instructions, ingredient details, and tips to make cooking simple and fun."
    },
    {
      title: "Connect & Celebrate",
      img:"https://www.shutterstock.com/image-photo/food-catering-cuisine-culinary-gourmet-260nw-1164537988.jpg",
      desc: "Join food lovers across the globe and celebrate the joy of cooking together."
    }
  ];

  return (
    <div style={{ 
      padding: "calc(80px + 2.5rem) 2.5rem 2.5rem",
      minHeight: "100vh",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      background: `
        linear-gradient(135deg,rgba(250, 135, 219, 0.96) 0%,rgb(217, 138, 195) 100%),
        radial-gradient(circle at top left,rgb(238, 201, 223),rgb(237, 169, 210) 160, 207))
      `,
      backgroundBlendMode: "overlay",
      color: "#1a1a1a",
      position: "relative",
      overflow: "hidden"
    }}>

      {/* Decorative floating shapes */}
      <div style={{ 
        position: "absolute",
        top: "10%",
        left: "-5%",
        width: "250px",
        height: "250px",
        background: "rgba(239, 231, 236, 0.3)",
        borderRadius: "50%",
        filter: "blur(60px)"
      }}></div>

      <div style={{ 
        position: "absolute",
        bottom: "10%",
        right: "-5%",
        width: "300px",
        height: "300px",
        background: "rgba(237, 229, 235, 0.59)",
        borderRadius: "50%",
        filter: "blur(80px)"
      }}></div>

      <h1 style={{ 
        textAlign: "center", 
        marginBottom: "1.5rem", 
        color: "#0077b6",
        fontSize: "3.5rem",
        fontWeight: "bold",
        textShadow: "2px 2px 6px rgba(244, 227, 236, 0.15)",
        position: "relative",
        zIndex: 2
      }}>
        About RecipeShare
      </h1>

      <p style={{ fontSize: "1.3rem", lineHeight: "1.8", marginBottom: "1.2rem", position: "relative", zIndex: 2 }}>  
        Welcome to <strong>RecipeShareApp</strong> – a vibrant hub where food connects people worldwide. 
        Discover new recipes, share your culinary creations, and find inspiration for every meal.  
      </p>

      <p style={{ fontSize: "1.3rem", lineHeight: "1.8", marginBottom: "1.2rem", position: "relative", zIndex: 2 }}>  
        Our mission is to make cooking enjoyable, social, and creative. Every dish tells a story – and here, your story matters.  
      </p>

      <h2 style={{ 
        textAlign: "center", 
        margin: "2.5rem 0 1.2rem", 
        color: "#0077b6",
        fontSize: "2.5rem",
        fontWeight: "600",
        position: "relative",
        zIndex: 2
      }}>
        Why You’ll Love Us 💙
      </h2>

      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "2rem",
        marginTop: "1.5rem",
        position: "relative",
        zIndex: 2
      }}>
        {highlights.map((h, idx) => (
          <div 
            key={idx}
            style={{
              background: "rgba(255,255,255,0.85)",
              borderRadius: "18px",
              overflow: "hidden",
              boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              cursor: "pointer"
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 12px 28px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.1)";
            }}
          >
            <img 
              src={h.img} 
              alt={h.title} 
              style={{ width: "100%", height: "200px", objectFit: "cover", filter: "brightness(1)" }}
            />
            <div style={{ padding: "1.2rem" }}>
              <h3 style={{ fontSize: "1.5rem", marginBottom: "0.5rem", color: "#0077b6" }}>{h.title}</h3>
              <p style={{ fontSize: "1rem", color: "#1a1a1a", lineHeight: "1.6" }}>{h.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <p style={{ fontSize: "1.3rem", lineHeight: "1.8", marginTop: "2.5rem", position: "relative", zIndex: 2 }}>  
        Share your recipes, explore new flavors, and join a community that celebrates food every day. Together, let's cook up happiness! 🌍🍲  
      </p>
    </div>
  );
}
