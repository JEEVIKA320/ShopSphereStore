import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './Products.css';

function AddEditProduct() {

  const navigate = useNavigate();

  const { id } = useParams();

  const [product, setProduct] = useState({
    title: '',
    price: '',
    category: '',
    image: '',
    description: '',
  });

  // LOAD PRODUCT FOR EDIT
  useEffect(() => {

    const storedProducts = JSON.parse(
      localStorage.getItem('products') || '[]'
    );

    // EDIT MODE
    if (id) {

      const found = storedProducts.find(
        (item) =>
          String(item.id) === String(id)
      );

      if (found) {
        setProduct(found);
      }
    }

  }, [id]);

  // INPUT CHANGE
  function handleChange(e) {

    const { name, value } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // SUBMIT
  function handleSubmit(e) {

    e.preventDefault();

    try {

      const storedProducts = JSON.parse(
        localStorage.getItem('products') || '[]'
      );

      // ADD PRODUCT
      if (!id) {

        const newProduct = {
          id: Date.now(),
          title: product.title,
          price: product.price,
          category: product.category,
          image: product.image,
          description: product.description,
        };

        const updatedProducts = [
          ...storedProducts,
          newProduct,
        ];

        localStorage.setItem(
          'products',
          JSON.stringify(updatedProducts)
        );

        alert('Product Added Successfully');

      }

      // EDIT PRODUCT
      else {

        const updatedProducts =
          storedProducts.map((item) =>

            String(item.id) === String(id)

              ? {
                  ...product,
                  id: item.id,
                }

              : item
          );

        localStorage.setItem(
          'products',
          JSON.stringify(updatedProducts)
        );

        alert(
          'Product Updated Successfully'
        );
      }

      navigate('/products');

    } catch (error) {

      console.error(error);

      alert('Something went wrong');
    }
  }

  return (

    <div className="page-wrapper">

      <div className="premium-card">

        {/* HEADER */}
        <div className="header-section">

          <h1>
            {id
              ? '✏️ Edit Product'
              : '🛒 Add Product'}
          </h1>

          <p>
            Add beautiful product details
          </p>

        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit}>

          {/* TITLE */}
          <div className="input-group">

            <label>
              Product Title
            </label>

            <input
              type="text"
              name="title"
              placeholder="Enter product title"
              value={product.title}
              onChange={handleChange}
              required
            />

          </div>

          {/* PRICE + CATEGORY */}
          <div className="two-column">

            <div className="input-group">

              <label>Price</label>

              <input
                type="number"
                name="price"
                placeholder="₹999"
                value={product.price}
                onChange={handleChange}
                required
              />

            </div>

            <div className="input-group">

              <label>Category</label>

              <input
                type="text"
                name="category"
                placeholder="Electronics"
                value={product.category}
                onChange={handleChange}
              />

            </div>

          </div>

          {/* IMAGE URL */}
          <div className="input-group">

            <label>
              Image URL
            </label>

            <input
              type="text"
              name="image"
              placeholder="Paste image URL"
              value={product.image}
              onChange={handleChange}
            />

          </div>

          {/* IMAGE PREVIEW */}
          {product.image && (

            <div className="preview-box">

              <img
                src={product.image}
                alt="preview"
              />

            </div>

          )}

          {/* DESCRIPTION */}
          <div className="input-group">

            <label>
              Description
            </label>

            <textarea
              name="description"
              rows="4"
              placeholder="Write product details..."
              value={product.description}
              onChange={handleChange}
            />

          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="submit-btn"
          >

            {id
              ? 'Update Product'
              : 'Add Product'}

          </button>

        </form>

      </div>

    </div>
  );
}

export default AddEditProduct;