import { useNavigate } from "react-router-dom";

function ProductCard({
  product,
  deleteProduct
}) {

  const navigate = useNavigate();

  const role =
    localStorage.getItem("role");

  // ADD TO CART
  function addToCart() {

    const cart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    cart.push(product);

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

    alert("Added to Cart");
  }

  // ADD TO WISHLIST
  function addToWishlist() {

    const wishlist = JSON.parse(
      localStorage.getItem("wishlist") || "[]"
    );

    wishlist.push(product);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(wishlist)
    );

    alert("Added to Wishlist");
  }

  return (

    <div style={styles.card}>

      {/* IMAGE */}
      <img
        src={product.image}
        alt={product.title}
        style={styles.image}
      />

      {/* TITLE */}
      <h3 style={styles.title}>
        {product.title}
      </h3>

      {/* CATEGORY */}
      <p style={styles.category}>
        Category : {product.category}
      </p>

      {/* PRICE */}
      <h2 style={styles.price}>
        ₹{product.price}
      </h2>

      {/* ADMIN BUTTONS */}
      {role === "admin" ? (

        <div style={styles.actions}>

          {/* VIEW */}
          <button
            style={styles.viewBtn}
            onClick={() =>
              navigate(`/product/${product.id}`)
            }
          >
            View
          </button>

          {/* EDIT */}
          <button
            style={styles.editBtn}
            onClick={() =>
              navigate(`/add-product/${product.id}`)
            }
          >
            Edit
          </button>

          {/* DELETE */}
          <button
            style={styles.deleteBtn}
            onClick={() =>
              deleteProduct(product.id)
            }
          >
            Delete
          </button>

        </div>

    ) : (

  /* USER BUTTONS */
  <div style={styles.actions}>

    {/* VIEW */}
    <button
      style={styles.viewBtn}
      onClick={() =>
        navigate(`/product/${product.id}`)
      }
    >
      View
    </button>

    {/* WISHLIST */}
    <button
      style={styles.wishlistBtn}
      onClick={addToWishlist}
    >
      ❤️ Wishlist
    </button>

    {/* CART */}
    <button
      style={styles.cartBtn}
      onClick={addToCart}
    >
      🛒 Cart
    </button>

  </div>

)}

    </div>
  );
}

const styles = {

  card: {
    width: "100%",
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    textAlign: "center"
  },

  image: {
    width: "150px",
    height: "180px",
    objectFit: "contain"
  },

  title: {
    fontSize: "22px",
    marginTop: "10px"
  },

  category: {
    color: "gray"
  },

  price: {
    color: "#b12704"
  },

  actions: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginTop: "15px",
    flexWrap: "wrap"
  },

  viewBtn: {
    padding: "8px 14px",
    border: "none",
    background: "gold",
    borderRadius: "20px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  editBtn: {
    padding: "8px 14px",
    border: "none",
    background: "#3b82f6",
    color: "white",
    borderRadius: "20px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  deleteBtn: {
    padding: "8px 14px",
    border: "none",
    background: "#ef4444",
    color: "white",
    borderRadius: "20px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  wishlistBtn: {
    padding: "10px 15px",
    border: "none",
    background: "#ec4899",
    color: "white",
    borderRadius: "20px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  cartBtn: {
    padding: "10px 15px",
    border: "none",
    background: "#22c55e",
    color: "white",
    borderRadius: "20px",
    cursor: "pointer",
    fontWeight: "bold"
  }

};

export default ProductCard;