import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Header() {

  const navigate = useNavigate();

  const [role, setRole] =
    useState(localStorage.getItem("role"));

  const [cartCount, setCartCount] =
    useState(0);

  const [wishCount, setWishCount] =
    useState(0);

  useEffect(() => {

    function updateHeader() {

      setRole(localStorage.getItem("role"));

      const cart =
        JSON.parse(localStorage.getItem("cart")) || [];

      const wishlist =
        JSON.parse(localStorage.getItem("wishlist")) || [];

      setCartCount(cart.length);
      setWishCount(wishlist.length);
    }

    updateHeader();

    window.addEventListener("storage", updateHeader);

    const interval =
      setInterval(updateHeader, 500);

    return () => {

      window.removeEventListener(
        "storage",
        updateHeader
      );

      clearInterval(interval);
    };

  }, []);

  function logout() {

    localStorage.removeItem("role");

    navigate("/login");

    setRole(null);
  }

  return (

    <header style={styles.header}>

      {/* LOGO */}
      <div
        style={styles.logo}
        onClick={() => navigate("/")}
      >
        🛍️ ShopSphere
      </div>

      {/* NAVIGATION */}
      <nav style={styles.nav}>

        <Link style={styles.link} to="/">
          Home
        </Link>

        <Link style={styles.link} to="/products">
          Products
        </Link>

        {/* ADMIN */}
        {role === "admin" && (
          <Link
            style={styles.link}
            to="/add-product"
          >
            Add Product
          </Link>
        )}

        {/* USERS */}
        {role && role !== "admin" && (
          <>
            <Link
              style={styles.link}
              to="/wishlist"
            >
              ❤️ Wishlist ({wishCount})
            </Link>

            <Link
              style={styles.link}
              to="/cart"
            >
              🛒 Cart ({cartCount})
            </Link>
<Link style={styles.link} to="/orders">
  My Orders
</Link>

          </>


        )}


        <Link style={styles.link} to="/about">
          About
        </Link>

        {role === "admin" && (
  <Link
    style={styles.link}
    to="/users"
  >
    Users
  </Link>
)}

        
      </nav>

      {/* RIGHT */}
      <div style={styles.right}>

        {!role ? (

          <button
            onClick={() => navigate("/login")}
            style={styles.login}
          >
            Login
          </button>

        ) : (

          <>
            <span style={styles.user}>
              👤 {role}
            </span>

            <button
              onClick={logout}
              style={styles.logout}
            >
              Logout
            </button>
          </>

        )}

      </div>

    </header>
  );
}

const styles = {

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 20px",
    background:
      "linear-gradient(90deg, #956e85, rgb(97, 120, 127))",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 1000
  },

  logo: {
    fontSize: "22px",
    fontWeight: "bold",
    cursor: "pointer"
  },

  nav: {
    display: "flex",
    gap: "20px",
    alignItems: "center"
  },

  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "15px"
  },

  right: {
    display: "flex",
    alignItems: "center",
    gap: "15px"
  },

  login: {
    padding: "6px 12px",
    background: "#ffd814",
    border: "none",
    borderRadius: "6px",
    fontWeight: "bold",
    cursor: "pointer"
  },

  logout: {
    padding: "6px 12px",
    background: "red",
    border: "none",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer"
  },

  user: {
    fontSize: "13px",
    background: "rgba(255,255,255,0.2)",
    padding: "4px 8px",
    borderRadius: "6px"
  }
};

export default Header;