import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

function Products() {

  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");

  const [category, setCategory] =
    useState("all");

  const [maxPrice, setMaxPrice] =
    useState(100000);

  // LOAD PRODUCTS
  useEffect(() => {

    const storedProducts = JSON.parse(
      localStorage.getItem("products") || "[]"
    );

    setProducts(storedProducts);

  }, []);

  // DELETE PRODUCT
  function deleteProduct(id) {

    const updatedProducts = products.filter(
      (product) =>
        String(product.id) !== String(id)
    );

    setProducts(updatedProducts);

    localStorage.setItem(
      "products",
      JSON.stringify(updatedProducts)
    );
  }

  // FILTER PRODUCTS
  const filteredProducts = products.filter(
    (product) => {

      const matchesSearch =
        product.title
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "all"
          ? true
          : product.category === category;

      const matchesPrice =
        Number(product.price) <= maxPrice;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesPrice
      );
    }
  );

  return (

    <div style={styles.page}>

      {/* TOP SECTION */}
      <div style={styles.topSection}>

        {/* TITLE */}
        <h1 style={styles.heading}>
          Premium Collection
        </h1>

        {/* SEARCH + CATEGORY */}
        <div style={styles.filters}>

          <input
            type="text"
            placeholder="Search Products..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            style={styles.search}
          />

          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
            style={styles.select}
          >

            <option value="all">
              All Categories
            </option>

            <option value="electronics">
              Electronics
            </option>

            <option value="jewelery">
              Jewellery
            </option>

            <option value="men's clothing">
              Men's Clothing
            </option>

            <option value="women's clothing">
              Women's Clothing
            </option>

          </select>

        </div>

        {/* PRICE */}
        <h2 style={styles.priceText}>
          Max Price : ₹{maxPrice}
        </h2>

        {/* RANGE */}
        <input
          type="range"
          min="0"
          max="100000"
          value={maxPrice}
          onChange={(e) =>
            setMaxPrice(e.target.value)
          }
          style={styles.range}
        />

      </div>

      {/* PRODUCTS */}
      <div style={styles.productsContainer}>

        {filteredProducts.length > 0 ? (

          filteredProducts.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
              deleteProduct={deleteProduct}
            />

          ))

        ) : (

          <h2>No Products Found</h2>

        )}

      </div>

    </div>
  );
}

const styles = {

  page: {
    background: "#f3f4f6",
    minHeight: "100vh",
    padding: "20px"
  },

  // TOP
  topSection: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "50px",
    paddingTop: "30px"
  },

  heading: {
    fontSize: "70px",
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: "40px"
  },

  filters: {
    display: "flex",
    gap: "15px",
    marginBottom: "30px"
  },

  search: {
    width: "250px",
    padding: "10px",
    border: "1px solid gray",
    borderRadius: "4px"
  },

  select: {
    padding: "10px",
    borderRadius: "4px"
  },

  priceText: {
    fontSize: "28px",
    marginBottom: "20px"
  },

  range: {
    width: "300px"
  },

  // PRODUCTS GRID
  productsContainer: {
    display: "grid",

    // ONLY 3 PRODUCTS PER ROW
    gridTemplateColumns:
      "repeat(3, 1fr)",

    gap: "25px",

    padding: "20px"
  }

};

export default Products;