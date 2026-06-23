import { useEffect, useState } from 'react';

function Wishlist() {

  const [wishlist, setWishlist] = useState([]);

  // Load wishlist
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("wishlist") || "[]");

    setWishlist(data);
  }, []);

  // update helper
  function updateWishlist(data) {
    setWishlist(data);
    localStorage.setItem("wishlist", JSON.stringify(data));
  }

  // remove item
  function removeItem(id) {
    const updated = wishlist.filter(item => item.id !== id);
    updateWishlist(updated);
  }

  // clear wishlist
  function clearWishlist() {
    updateWishlist([]);
  }

  // move to cart
  function moveToCart(item) {

    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    const exists = cart.find(p => p.id === item.id);

    let updatedCart;

    if (exists) {
      updatedCart = cart.map(p =>
        p.id === item.id
          ? { ...p, qty: (p.qty || 1) + 1 }
          : p
      );
    } else {
      updatedCart = [...cart, { ...item, qty: 1 }];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    // remove from wishlist
    const updatedWishlist = wishlist.filter(p => p.id !== item.id);
    updateWishlist(updatedWishlist);

    alert("Moved to cart!");
  }

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial' }}>

      <h1 style={{ textAlign: 'center' }}>💖 My Wishlist</h1>

      {wishlist.length === 0 ? (
        <h2 style={{ textAlign: 'center' }}>Wishlist is Empty</h2>
      ) : (
        <>
          {wishlist.map(item => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                padding: '20px',
                marginBottom: '15px',
                border: '1px solid #eee',
                borderRadius: '12px',
                background: '#fff'
              }}
            >

              {/* IMAGE */}
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: '100px',
                  height: '100px',
                  objectFit: 'contain'
                }}
              />

              {/* DETAILS */}
              <div style={{ flex: 1 }}>

                <h3>{item.title}</h3>
                <h2>₹{item.price}</h2>

                <p style={{ color: 'green' }}>
                  In Wishlist ❤️
                </p>

              </div>

              {/* BUTTONS */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>

                <button
                  onClick={() => moveToCart(item)}
                  style={{
                    background: '#ffd814',
                    border: 'none',
                    padding: '10px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  Move to Cart
                </button>

                <button
                  onClick={() => removeItem(item.id)}
                  style={{
                    background: 'red',
                    color: 'white',
                    border: 'none',
                    padding: '10px',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  Remove
                </button>

              </div>

            </div>
          ))}

          {/* ACTIONS */}
          <div style={{ textAlign: 'center', marginTop: '20px' }}>

            <button
              onClick={clearWishlist}
              style={{
                padding: '10px 20px',
                background: '#777',
                color: 'white',
                border: 'none',
                borderRadius: '6px'
              }}
            >
              Clear Wishlist
            </button>

          </div>

        </>
      )}

    </div>
  );
}

export default Wishlist;