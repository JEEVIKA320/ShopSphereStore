import { useEffect, useState } from "react";

function Users() {

  const [users, setUsers] =
    useState([]);

  useEffect(() => {

    const storedUsers = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    setUsers(storedUsers);

  }, []);

  // DELETE USER
  function deleteUser(id) {

    const updatedUsers =
      users.filter(
        (user) =>
          String(user.id) !== String(id)
      );

    setUsers(updatedUsers);

    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );

    alert("User Deleted");
  }

  return (

    <div style={styles.page}>

      <h1 style={styles.heading}>
        👥 Registered Users
      </h1>

      <h2 style={styles.count}>
        Total Users : {users.length}
      </h2>

      {users.length === 0 ? (

        <div style={styles.empty}>
          No Users Found
        </div>

      ) : (

        <div style={styles.grid}>

          {users.map((user) => (

            <div
              key={user.id}
              style={styles.card}
            >

              <div style={styles.avatar}>
                👤
              </div>

              <h2 style={styles.username}>
                {user.username}
              </h2>

              <p style={styles.role}>
                Customer Account
              </p>

              <p style={styles.id}>
                User ID :
                {" "}
                {user.id}
              </p>

              <button
                style={styles.deleteBtn}
                onClick={() =>
                  deleteUser(user.id)
                }
              >
                Delete User
              </button>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

const styles = {

  page: {
    minHeight: "100vh",
    background: "#f3f4f6",
    padding: "30px"
  },

  heading: {
    textAlign: "center",
    fontSize: "40px",
    marginBottom: "10px"
  },

  count: {
    textAlign: "center",
    color: "gray",
    marginBottom: "40px"
  },

  empty: {
    textAlign: "center",
    fontSize: "22px",
    marginTop: "100px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(3, 1fr)",
    gap: "25px"
  },

  card: {
    background: "white",
    padding: "30px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow:
      "0 5px 15px rgba(0,0,0,0.1)"
  },

  avatar: {
    fontSize: "60px",
    marginBottom: "10px"
  },

  username: {
    marginBottom: "10px"
  },

  role: {
    color: "gray",
    marginBottom: "10px"
  },

  id: {
    fontSize: "14px",
    color: "#555",
    marginBottom: "20px"
  },

  deleteBtn: {
    padding: "12px 18px",
    border: "none",
    background: "#ef4444",
    color: "white",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  }

};

export default Users;