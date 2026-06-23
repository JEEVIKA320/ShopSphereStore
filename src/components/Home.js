import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (
    <div style={styles.page}>

      {/* HERO SECTION */}
      <div style={styles.hero}>

        <div style={styles.overlay}>

          <h1 style={styles.title}>
            Welcome to ShopSphere
          </h1>

          <p style={styles.subtitle}>
            Premium Shopping Experience Crafted for You
          </p>

          <button
            onClick={() => navigate("/products")}
            style={styles.button}
          >
            Start Shopping
          </button>

        </div>

      </div>

      {/* FEATURE STRIP */}
      <div style={styles.features}>

        <div style={styles.featureBox}>
          🚚 Fast Delivery
        </div>

        <div style={styles.featureBox}>
          🔒 Secure Payments
        </div>

        <div style={styles.featureBox}>
          💯 Quality Products
        </div>

        <div style={styles.featureBox}>
          🎧 24/7 Support
        </div>

      </div>

    </div>
  );
}

const styles = {

 page: {
  height: "100vh",
  fontFamily: "Arial",
  background: "#0a0f1c"
},

hero: {
  height: "85vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  /* 🔥 PREMIUM MULTI-LAYER BACKGROUND */
  backgroundImage: `
    linear-gradient(rgba(19,25,33,0.45), rgba(35,47,62,0.55)),
    url('https://images.unsplash.com/photo-1521334884684-d80222895322')
  `,

  backgroundSize: "cover",
  backgroundPosition: "center",
  position: "relative"
},
  overlay: {
    background: "rgba(0,0,0,0.55)",
    padding: "50px",
    textAlign: "center",
    borderRadius: "16px",
    color: "white",
    backdropFilter: "blur(6px)"
  },

  title: {
    fontSize: "48px",
    marginBottom: "10px",
    fontWeight: "bold",
    letterSpacing: "1px"
  },

  subtitle: {
    fontSize: "18px",
    marginBottom: "25px",
    opacity: 0.9
  },

  button: {
    padding: "14px 30px",
    border: "none",
    background: "linear-gradient(90deg, #ffcc00, #ff9900)",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "16px"
  },

  features: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    padding: "30px",
    background: "#0b1220",
    flexWrap: "wrap"
  },

  featureBox: {
    background: "#111827",
    padding: "15px 25px",
    borderRadius: "10px",
    color: "white",
    fontSize: "15px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.3)"
  }
};

export default Home;