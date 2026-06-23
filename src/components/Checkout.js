import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {

  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem("cart");

    let data = [];
    try {
      data = raw ? JSON.parse(raw) : [];
    } catch {
      data = [];
    }

    setCart(
      data.map(item => ({
        ...item,
        qty: item.qty || 1
      }))
    );
  }, []);

  const total = cart.reduce(
    (sum, item) => sum + (item.price || 0) * (item.qty || 1),
    0
  );

  function placeOrder() {

    if (cart.length === 0) return alert("Cart is empty");
    if (!phone.trim()) return alert("Enter phone number");
    if (!address.trim()) return alert("Enter address");

    const orders = JSON.parse(localStorage.getItem("orders") || "[]");

    const newOrder = {
      id: Date.now(),
      items: cart,
      total,
      phone,
      address,
      date: new Date().toLocaleString()
    };

    localStorage.setItem("orders", JSON.stringify([...orders, newOrder]));
    localStorage.setItem("cart", JSON.stringify([]));

    alert("🎉 Order Placed Successfully!");
    navigate("/orders");
  }

  return (
    <div style={styles.page}>

      <div style={styles.header}>
        <h1>Secure Checkout</h1>
        <p>Review your order before placing it</p>
      </div>

      <div style={styles.container}>

        {/* LEFT */}
        <div style={styles.left}>

          <div style={styles.card}>
            <h2>📞 Contact Information</h2>

            <input
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={styles.input}
            />

            <textarea
              placeholder="Full Delivery Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              style={styles.textarea}
            />
          </div>

          <div style={styles.card}>
            <h2>🛍 Items</h2>

            {cart.length === 0 ? (
              <p>No items in cart</p>
            ) : (
              cart.map(item => (
                <div key={item.id} style={styles.item}>
                  <div>
                    <b>{item.title}</b>
                    <p style={{ fontSize: "12px", color: "gray" }}>
                      Qty: {item.qty}
                    </p>
                  </div>

                  <b>₹{item.price * item.qty}</b>
                </div>
              ))
            )}

          </div>

        </div>

        {/* RIGHT */}
        <div style={styles.right}>

          <div style={styles.summary}>

            <h2>Order Summary</h2>

            <div style={styles.row}>
              <span>Subtotal</span>
              <span>₹{total}</span>
            </div>

            <div style={styles.row}>
              <span>Shipping</span>
              <span style={{ color: "green" }}>FREE</span>
            </div>

            <hr />

            <div style={styles.total}>
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            <button onClick={placeOrder} style={styles.button}>
              Place Secure Order
            </button>

            <p style={styles.note}>
              🔒 Your payment info is safe and encrypted
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

const styles = {

  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #eef2f7, #f8f9fb)",
    padding: "20px",
    fontFamily: "Arial"
  },

  header: {
    textAlign: "center",
    marginBottom: "20px"
  },

  container: {
    display: "flex",
    gap: "20px",
    maxWidth: "1100px",
    margin: "auto"
  },

  left: {
    flex: 2,
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },

  right: {
    flex: 1
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "14px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
  },

  input: {
    width: "100%",
    padding: "12px",
    marginTop: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd"
  },

  textarea: {
    width: "100%",
    height: "90px",
    padding: "12px",
    marginTop: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd"
  },

  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px 0",
    borderBottom: "1px solid #eee"
  },

  summary: {
    background: "#fff",
    padding: "20px",
    borderRadius: "14px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    position: "sticky",
    top: "20px"
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    margin: "10px 0"
  },

  total: {
    display: "flex",
    justifyContent: "space-between",
    fontWeight: "bold",
    fontSize: "18px",
    marginTop: "10px"
  },

  button: {
    width: "100%",
    marginTop: "15px",
    padding: "14px",
    background: "linear-gradient(90deg, #ffcc00, #ffb300)",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer"
  },

  note: {
    fontSize: "12px",
    textAlign: "center",
    marginTop: "10px",
    color: "gray"
  }
};

export default Checkout;