import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './Products.css';

function ProductDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] =
    useState(null);

  useEffect(() => {

    const products =
      JSON.parse(
        localStorage.getItem('products')
        || '[]'
      );

    const found =
      products.find(
        (item) =>
          item.id === Number(id)
      );

    if (found) {
      setProduct(found);
    }

  }, [id]);

  if (!product) {
    return (
      <h2
        style={{
          textAlign: 'center',
          marginTop: '50px',
        }}
      >
        Product Not Found
      </h2>
    );
  }

  return (

    <div className='page-wrapper'>

      <div
        className='premium-card'
        style={{
          maxWidth: '1050px',
          padding: '45px',
        }}
      >

        <div
          style={{
            display: 'flex',
            gap: '45px',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >

          {/* Image */}

          <div>

            <img
              src={product.image}
              alt={product.title}
              style={{
                width: '340px',
                height: '340px',
                objectFit: 'contain',
                borderRadius: '18px',
                border:
                  '1px solid #ddd',
                padding: '20px',
              }}
            />

          </div>

          {/* Details */}

          <div
            style={{
              flex: 1,
            }}
          >

            <h1
              style={{
                marginBottom: '15px',
                fontSize: '38px',
              }}
            >
              {product.title}
            </h1>

            <p
              style={{
                color: '#666',
                marginBottom: '15px',
                fontSize: '18px',
              }}
            >
              Category :
              {' '}
              {product.category}
            </p>

            <h2
              style={{
                marginBottom: '25px',
                fontSize: '34px',
              }}
            >
              ₹{product.price}
            </h2>

            <div>

              <h3
                style={{
                  fontSize: '26px',
                  marginBottom: '10px',
                }}
              >
                Description
              </h3>

              <p
                style={{
                  lineHeight: '2',
                  color: '#444',
                  fontSize: '18px',
                }}
              >
                {product.description}
              </p>

            </div>

            <button
              className='submit-btn'
              style={{
                marginTop: '35px',
                width: '260px',
                fontSize: '18px',
              }}
              onClick={() =>
                navigate('/products')
              }
            >
              ← Back to Products
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;