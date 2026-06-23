import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {

  const navigate = useNavigate();

  const [cart, setCart] = useState([]);

  // LOAD CART
  useEffect(() => {

    const data = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    setCart(
      data.map(item => ({
        ...item,
        qty: item.qty || 1
      }))
    );

  }, []);

  // REMOVE ITEM
  function removeFromCart(id) {

    const updatedCart = cart.filter(
      item =>
        String(item.id) !== String(id)
    );

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  }

  // CHANGE QTY
  function changeQty(id, type) {

    const updatedCart = cart.map(item => {

      if (
        String(item.id) === String(id)
      ) {

        let qty = item.qty || 1;

        if (type === "inc") {
          qty++;
        }

        if (
          type === "dec" &&
          qty > 1
        ) {
          qty--;
        }

        return {
          ...item,
          qty
        };
      }

      return item;
    });

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  }

  // TOTAL
  const total = cart.reduce(
    (sum, item) =>
      sum +
      Number(item.price) *
      Number(item.qty),
    0
  );

  return (

    <div style={styles.page}>

      <h1 style={styles.heading}>
        🛒 My Cart
      </h1>

      {cart.length === 0 ? (

        <div style={styles.empty}>
          Cart is Empty
        </div>

      ) : (

        <div style={styles.container}>

          {/* LEFT */}
          <div style={styles.left}>

            {cart.map(item => (

              <div
                key={item.id}
                style={styles.card}
              >

                <img
                  src={item.image}
                  alt={item.title}
                  style={styles.image}
                />

                <div style={styles.info}>

                  <h2>
                    {item.title}
                  </h2>

                  <p>
                    ₹{item.price}
                  </p>

                  {/* QTY */}
                  <div style={styles.qtyBox}>

                    <button
                      style={styles.qtyBtn}
                      onClick={() =>
                        changeQty(
                          item.id,
                          "dec"
                        )
                      }
                    >
                      -
                    </button>

                    <span>
                      {item.qty}
                    </span>

                    <button
                      style={styles.qtyBtn}
                      onClick={() =>
                        changeQty(
                          item.id,
                          "inc"
                        )
                      }
                    >
                      +
                    </button>

                  </div>

                  <button
                    style={styles.removeBtn}
                    onClick={() =>
                      removeFromCart(item.id)
                    }
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

          {/* RIGHT */}
          <div style={styles.right}>

            <div style={styles.summary}>

              <h2>
                Cart Summary
              </h2>

              <hr />

              <div style={styles.row}>
                <span>
                  Total Items
                </span>

                <span>
                  {cart.length}
                </span>
              </div>

              <div style={styles.row}>
                <span>
                  Total Price
                </span>

                <span>
                  ₹{total}
                </span>
              </div>
{/* CHECKOUT */}
<button
  style={styles.checkoutBtn}
  onClick={() =>
    navigate("/checkout")
  }
>
  Proceed To Checkout
</button>

{/* CLEAR CART */}
<button
  style={styles.clearBtn}
  onClick={() => {

    localStorage.removeItem("cart");

    setCart([]);

    alert("Cart Cleared");

  }}
>
  Clear Cart
</button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

const styles = {

  page: {
    padding: "20px",
    background: "#f3f4f6",
    minHeight: "100vh"
  },

  heading: {
    textAlign: "center",
    marginBottom: "30px"
  },

  empty: {
    textAlign: "center",
    fontSize: "25px",
    marginTop: "100px"
  },

  container: {
    display: "flex",
    gap: "20px"
  },

  left: {
    flex: 2
  },

  right: {
    flex: 1
  },

  card: {
    display: "flex",
    gap: "20px",
    background: "white",
    padding: "20px",
    marginBottom: "20px",
    borderRadius: "10px",
    boxShadow:
      "0 2px 8px rgba(0,0,0,0.1)"
  },

  image: {
    width: "120px",
    height: "120px",
    objectFit: "contain"
  },

  info: {
    flex: 1
  },

  qtyBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "10px"
  },

  qtyBtn: {
    padding: "5px 12px",
    border: "none",
    background: "#ddd",
    cursor: "pointer",
    borderRadius: "5px"
  },

  removeBtn: {
    marginTop: "15px",
    padding: "10px 15px",
    border: "none",
    background: "red",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer"
  },

  summary: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow:
      "0 2px 8px rgba(0,0,0,0.1)",
    position: "sticky",
    top: "20px"
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    margin: "15px 0"
  },

  checkoutBtn: {
  width: "100%",
  padding: "14px",
  border: "none",
  background: "#22c55e",
  color: "white",
  borderRadius: "8px",
  fontWeight: "bold",
  cursor: "pointer",
  marginTop: "20px"
},

clearBtn: {
  width: "100%",
  padding: "14px",
  border: "none",
  background: "#ef4444",
  color: "white",
  borderRadius: "8px",
  fontWeight: "bold",
  cursor: "pointer",
  marginTop: "10px"
}
};

export default Cart;