import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  function handleLogin(e) {

    e.preventDefault();

    // ADMIN LOGIN
    if (
      username === "admin" &&
      password === "admin123"
    ) {

      localStorage.setItem(
        "role",
        "admin"
      );

      alert("Admin Login Successful");

      navigate("/products");

      return;
    }

    // USERS LOGIN
    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const validUser = users.find(
      (user) =>
        user.username === username &&
        user.password === password
    );

    if (validUser) {

      localStorage.setItem(
        "role",
        username
      );

      alert("Login Successful");

      navigate("/");

    } else {

      alert("Invalid Username or Password");

    }
  }

  return (

    <div style={styles.page}>

      {/* LEFT SIDE */}
      <div style={styles.leftSection}>

        <div style={styles.overlay}>

          <h1 style={styles.brand}>
            🛍 ShopSphere
          </h1>

          <h2 style={styles.tagline}>
            Premium Shopping Experience
          </h2>

          <p style={styles.description}>
            Explore trending fashion,
            electronics, lifestyle products
            and much more with secure
            shopping experience.
          </p>

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div style={styles.rightSection}>

        <div style={styles.loginCard}>

          <div style={styles.topBadge}>
            Welcome Back 👋
          </div>

          <h1 style={styles.heading}>
            Login
          </h1>

          <p style={styles.subHeading}>
            Sign in to continue shopping
          </p>

          <form
            onSubmit={handleLogin}
            style={styles.form}
          >

            {/* USERNAME */}
            <div style={styles.inputGroup}>

              <label style={styles.label}>
                Username
              </label>

              <input
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) =>
                  setUsername(e.target.value)
                }
                style={styles.input}
                required
              />

            </div>

            {/* PASSWORD */}
            <div style={styles.inputGroup}>

              <label style={styles.label}>
                Password
              </label>

              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                style={styles.input}
                required
              />

            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              style={styles.loginBtn}
            >
              Login Now
            </button>

          </form>

          {/* SIGNUP */}
          <p style={styles.signupText}>

            Don't have an account?

            <Link
              to="/signup"
              style={styles.signupLink}
            >
              Signup
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}

const styles = {

  page: {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontFamily: "Arial",
  background: "#f4f6f9"
},

  // LEFT
  leftSection: {
    flex: 1,
    backgroundImage:
      "url('https://images.unsplash.com/photo-1522199755839-a2bacb67c546')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative"
  },

  overlay: {
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(rgba(19,25,33,0.75), rgba(35,47,62,0.8))",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "70px",
    color: "white"
  },

  brand: {
    fontSize: "65px",
    marginBottom: "20px"
  },

  tagline: {
    fontSize: "38px",
    marginBottom: "20px"
  },

  description: {
    fontSize: "20px",
    lineHeight: "1.9",
    maxWidth: "500px",
    color: "#e5e7eb"
  },

  // RIGHT
  rightSection: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px"
  },

  loginCard: {
    width: "100%",
    maxWidth: "500px",
    background: "white",
    padding: "50px",
    borderRadius: "30px",
    boxShadow:
      "0 15px 40px rgba(0,0,0,0.08)"
  },

  topBadge: {
    display: "inline-block",
    background: "#fff7ed",
    color: "#ff9900",
    padding: "10px 20px",
    borderRadius: "50px",
    fontWeight: "bold",
    marginBottom: "20px"
  },

  heading: {
    fontSize: "50px",
    marginBottom: "10px",
    color: "#111827"
  },

  subHeading: {
    color: "#6b7280",
    marginBottom: "35px",
    fontSize: "17px"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "25px"
  },

  inputGroup: {
    display: "flex",
    flexDirection: "column"
  },

  label: {
    marginBottom: "10px",
    fontWeight: "bold",
    color: "#374151"
  },

  input: {
    padding: "16px",
    borderRadius: "12px",
    border: "1px solid #d1d5db",
    fontSize: "16px",
    outline: "none",
    transition: "0.3s"
  },

  loginBtn: {
    padding: "16px",
    border: "none",
    borderRadius: "14px",
    background:
      "linear-gradient(90deg,#ff9900,#ffb84d)",
    color: "black",
    fontWeight: "bold",
    fontSize: "17px",
    cursor: "pointer",
    marginTop: "10px",
    boxShadow:
      "0 10px 25px rgba(255,153,0,0.3)"
  },

  signupText: {
    textAlign: "center",
    marginTop: "30px",
    color: "#6b7280"
  },

  signupLink: {
    marginLeft: "8px",
    color: "#ff9900",
    textDecoration: "none",
    fontWeight: "bold"
  }

};

export default Login;