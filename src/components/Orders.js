import { useEffect, useState } from "react";

function Orders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("orders") || "[]");
    setOrders(data.reverse()); // latest first
  }, []);

  return (
    <div style={styles.page}>

      <h1 style={styles.title}>📦 My Orders</h1>

      {orders.length === 0 ? (
        <div style={styles.empty}>
          No orders found 🛍️
        </div>
      ) : (
        orders.map(order => (
          <div key={order.id} style={styles.card}>

            {/* HEADER */}
            <div style={styles.header}>
              <div>
                <h3>Order ID: {order.id}</h3>
                <p style={{ color: "gray" }}>{order.date}</p>
              </div>

              <span style={styles.status}>
                Processing
              </span>
            </div>

            {/* ITEMS */}
            <div style={styles.items}>
              {order.items.map(item => (
                <div key={item.id} style={styles.item}>
                  <span>{item.title} × {item.qty}</span>
                  <b>₹{item.price * item.qty}</b>
                </div>
              ))}
            </div>

            {/* FOOTER */}
            <div style={styles.footer}>
              <div>
                <p><b>Phone:</b> {order.phone}</p>
                <p><b>Address:</b> {order.address}</p>
              </div>

              <h3>Total: ₹{order.total}</h3>
            </div>

          </div>
        ))
      )}

    </div>
  );
}

const styles = {

  page: {
    padding: "30px",
    background: "linear-gradient(135deg, #eef2f7, #f8f9fb)",
    minHeight: "100vh",
    fontFamily: "Arial"
  },

  title: {
    textAlign: "center",
    marginBottom: "20px"
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "14px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    marginBottom: "20px",
    maxWidth: "900px",
    marginLeft: "auto",
    marginRight: "auto"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    borderBottom: "1px solid #eee",
    paddingBottom: "10px",
    marginBottom: "10px"
  },

  status: {
    background: "#ffcc00",
    padding: "5px 12px",
    borderRadius: "20px",
    fontWeight: "bold",
    height: "fit-content"
  },

  items: {
    marginTop: "10px"
  },

  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px 0",
    borderBottom: "1px solid #f0f0f0"
  },

  footer: {
    marginTop: "15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  empty: {
    textAlign: "center",
    padding: "50px",
    background: "#fff",
    borderRadius: "10px",
    maxWidth: "500px",
    margin: "auto"
  }
};

export default Orders;