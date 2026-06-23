function About() {

  return (

    <div style={styles.page}>

      {/* HERO SECTION */}
      <div style={styles.heroSection}>

        <div style={styles.overlay}>

          <div style={styles.badge}>
            ✨ Premium Shopping Experience
          </div>

          <h1 style={styles.heroTitle}>
            About ShopSphere
          </h1>

          <p style={styles.heroSubtitle}>
            Your one-stop destination for electronics,
            fashion, and daily essentials.
            We bring you the best products
            at the best prices.
          </p>

          <div style={styles.heroButtons}>

            <button style={styles.primaryBtn}>
              Explore Products
            </button>

            <button style={styles.secondaryBtn}>
              Learn More
            </button>

          </div>

        </div>

      </div>

      {/* STORY SECTION */}
      <div style={styles.storyContainer}>

        <div style={styles.storyLeft}>

          <div style={styles.smallTag}>
            OUR JOURNEY
          </div>

          <h2 style={styles.storyTitle}>
            Building The Future
            Of Online Shopping
          </h2>

          <p style={styles.storyText}>
            ShopSphere was created with a simple goal —
            to make online shopping easy,
            fast, and affordable.
            We connect customers with quality
            products from trusted sellers.
            Our platform ensures smooth shopping
            experience with secure payments
            and quick delivery.
          </p>

        </div>

        <div style={styles.storyRight}>

          <div style={styles.imageCard}>

            <h1 style={styles.bigNumber}>
              2026
            </h1>

            <p style={styles.imageText}>
              Trusted Ecommerce Platform
            </p>

          </div>

        </div>

      </div>

      {/* FEATURES */}
      <div style={styles.featuresWrapper}>

        <div style={styles.featureCard}>

          <div style={styles.iconWrap}>
            🚚
          </div>

          <h3 style={styles.featureTitle}>
            Fast Delivery
          </h3>

          <p style={styles.featureText}>
            Get your products delivered
            quickly to your doorstep.
          </p>

        </div>

        <div style={styles.featureCard}>

          <div style={styles.iconWrap}>
            🔒
          </div>

          <h3 style={styles.featureTitle}>
            Secure Payments
          </h3>

          <p style={styles.featureText}>
            Your transactions are
            100% safe and encrypted.
          </p>

        </div>

        <div style={styles.featureCard}>

          <div style={styles.iconWrap}>
            ⭐
          </div>

          <h3 style={styles.featureTitle}>
            Quality Products
          </h3>

          <p style={styles.featureText}>
            We ensure only high-quality
            products reach you.
          </p>

        </div>

        <div style={styles.featureCard}>

          <div style={styles.iconWrap}>
            💰
          </div>

          <h3 style={styles.featureTitle}>
            Best Prices
          </h3>

          <p style={styles.featureText}>
            We offer competitive prices
            for all products.
          </p>

        </div>

      </div>

      {/* STATS */}
      <div style={styles.statsSection}>

        <div style={styles.statCard}>
          <h1 style={styles.statNumber}>
            10K+
          </h1>

          <p style={styles.statLabel}>
            Happy Customers
          </p>
        </div>

        <div style={styles.statCard}>
          <h1 style={styles.statNumber}>
            500+
          </h1>

          <p style={styles.statLabel}>
            Premium Products
          </p>
        </div>

        <div style={styles.statCard}>
          <h1 style={styles.statNumber}>
            24/7
          </h1>

          <p style={styles.statLabel}>
            Customer Support
          </p>
        </div>

      </div>

      {/* FOOTER */}
      <div style={styles.footer}>
        © 2026 ShopSphere.
        All rights reserved.
      </div>

    </div>
  );
}

const styles = {

  page: {
    background: "#f4f6f9",
    minHeight: "100vh",
    fontFamily: "Arial"
  },

  // HERO
  heroSection: {
    height: "520px",

    backgroundImage:
  "url('https://images.unsplash.com/photo-1522199755839-a2bacb67c546?q=80&w=1974&auto=format&fit=crop')",

    backgroundSize: "cover",
    backgroundPosition: "center",

    display: "flex",
    justifyContent: "center",
    alignItems: "center",

    position: "relative"
  },

  overlay: {
    width: "100%",
    height: "100%",
    background:
  "linear-gradient(rgba(55, 58, 62, 0.45), rgba(76, 80, 86, 0.55))",

    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",

    textAlign: "center",
    color: "white",
    padding: "20px"
  },

  badge: {
    padding: "10px 22px",
    borderRadius: "50px",
    background:
      "rgba(255,255,255,0.15)",
    backdropFilter: "blur(10px)",
    marginBottom: "25px",
    fontWeight: "bold",
    fontSize: "14px",
    letterSpacing: "1px"
  },

  heroTitle: {
    fontSize: "78px",
    fontWeight: "bold",
    marginBottom: "25px"
  },

  heroSubtitle: {
    fontSize: "22px",
    lineHeight: "1.9",
    color: "#f3f4f6",
    maxWidth: "850px",
    marginBottom: "35px"
  },

  heroButtons: {
    display: "flex",
    gap: "20px"
  },

  primaryBtn: {
    padding: "16px 35px",
    border: "none",
    borderRadius: "50px",
    background:
      "linear-gradient(90deg,#ff9900,#ffb84d)",
    color: "black",
    fontWeight: "bold",
    fontSize: "16px",
    cursor: "pointer",
    boxShadow:
      "0 10px 30px rgba(255,153,0,0.3)"
  },

  secondaryBtn: {
    padding: "16px 35px",
    borderRadius: "50px",
    border: "2px solid rgba(255,255,255,0.4)",
    background: "transparent",
    color: "white",
    fontWeight: "bold",
    fontSize: "16px",
    cursor: "pointer",
    backdropFilter: "blur(10px)"
  },

  // STORY
  storyContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "40px",
    padding: "90px 70px"
  },

  storyLeft: {
    flex: 1
  },

  smallTag: {
    color: "#ff9900",
    fontWeight: "bold",
    marginBottom: "20px",
    letterSpacing: "2px"
  },

  storyTitle: {
    fontSize: "55px",
    lineHeight: "1.2",
    marginBottom: "25px",
    color: "#111827"
  },

  storyText: {
    fontSize: "18px",
    lineHeight: "2",
    color: "#4b5563"
  },

  storyRight: {
    flex: 1,
    display: "flex",
    justifyContent: "center"
  },

  imageCard: {
    width: "380px",
    height: "380px",

    backgroundImage:
  "url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3')",

    backgroundSize: "cover",
    backgroundPosition: "center",

    borderRadius: "35px",

    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",

    color: "white",

    position: "relative",
    overflow: "hidden",

    boxShadow:
      "0 20px 50px rgba(0,0,0,0.2)"
  },

  bigNumber: {
    fontSize: "80px",
    zIndex: 2,
    textShadow:
      "0 4px 15px rgba(0,0,0,0.5)"
  },

  imageText: {
    zIndex: 2,
    fontSize: "18px"
  },

  // FEATURES
  featuresWrapper: {
    display: "grid",
    gridTemplateColumns:
      "repeat(4, 1fr)",
    gap: "30px",
    padding: "20px 70px 90px"
  },

  featureCard: {
    background: "white",
    borderRadius: "28px",
    padding: "40px 25px",
    textAlign: "center",
    boxShadow:
      "0 10px 30px rgba(0,0,0,0.08)"
  },

  iconWrap: {
    width: "90px",
    height: "90px",
    borderRadius: "25px",
    background:
      "linear-gradient(135deg,#ff9900,#ffb84d)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "42px",
    margin: "auto",
    marginBottom: "25px"
  },

  featureTitle: {
    fontSize: "28px",
    marginBottom: "15px",
    color: "#111827"
  },

  featureText: {
    color: "#6b7280",
    lineHeight: "1.8"
  },

  // STATS
  statsSection: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    padding: "0 70px 80px"
  },

  statCard: {
    background: "white",
    width: "280px",
    padding: "40px",
    borderRadius: "25px",
    textAlign: "center",
    boxShadow:
      "0 10px 30px rgba(0,0,0,0.08)"
  },

  statNumber: {
    fontSize: "60px",
    color: "#ff9900",
    marginBottom: "10px"
  },

  statLabel: {
    fontSize: "18px",
    color: "#4b5563"
  },

  // FOOTER
  footer: {
    textAlign: "center",
    padding: "35px",
    background: "white",
    borderTop:
      "1px solid #e5e7eb",
    color: "#6b7280"
  }

}

export default About;