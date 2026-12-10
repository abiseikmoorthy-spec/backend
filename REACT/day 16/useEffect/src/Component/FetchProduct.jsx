
import { useState, useEffect } from "react";
import "./FetchProducts.css";

const FetchProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=10")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">
      <h1>Product List</h1>

      {loading ? (
        <div className="product-grid">
          {Array.from({ length: 10 }).map((_, index) => (
            <div className="skeleton-card" key={index}>
              <div className="skeleton-image"></div>
              <div className="skeleton-text"></div>
              <div className="skeleton-price"></div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <h2>No Products Found</h2>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <img
                src={product.thumbnail}
                alt={product.title}
              />
              <h3>{product.title}</h3>
              <p>Price: ${product.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FetchProducts;
