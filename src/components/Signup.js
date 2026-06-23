import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Signup() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleSignup(e) {

    e.preventDefault();

    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const userExists = users.find(
      (u) => u.username === username
    );

    if (userExists) {
      alert("User already exists");
      return;
    }

    const newUser = {
      username,
      password
    };

    users.push(newUser);

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    alert("Signup Successful");

    navigate("/login");
  }

  return (

    <div style={styles.container}>

      <h2>Signup</h2>

      <form onSubmit={handleSignup}>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
          style={styles.input}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          style={styles.input}
          required
        />

        <button style={styles.button}>
          Signup
        </button>

      </form>

      <p>
        Already have account?
        <Link to="/login"> Login</Link>
      </p>

    </div>
  );
}

const styles = {

  container: {
    width: "300px",
    margin: "50px auto"
  },

  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px"
  },

  button: {
    width: "100%",
    padding: "10px",
    background: "green",
    color: "white",
    border: "none",
    cursor: "pointer"
  }
};

export default Signup;