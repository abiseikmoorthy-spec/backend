
import { useState, useEffect } from "react";

const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=10")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product List</h1>

      {loading ? (
        <div>
          {Array.from({ length: 10 }).map((_, index) => (
            <div
              key={index}
              style={{
                width: "200px",
                height: "200px",
                background: "#ddd",
                margin: "10px",
                display: "inline-block",
                borderRadius: "10px",
                animation: "pulse 1s infinite alternate",
              }}
            >
              Loading...
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <h2>No Products Found</h2>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              style={{
                border: "1px solid gray",
                padding: "15px",
                borderRadius: "10px",
              }}
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                width="150"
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

export default App;
