
import React, { useState, useEffect, useMemo } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  // Fetch products when page opens
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  // Get unique categories
  const categories = useMemo(() => {
    return [
      ...new Set(products.map((product) => product.category)),
    ];
  }, [products]);

  // Search and category filter
  const filteredProducts = useMemo(() => {
    console.log("Filtering products");

    return products.filter((product) => {
      const matchName = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchCategory =
        category === "All" || product.category === category;

      return matchName && matchCategory;
    });
  }, [products, search, category]);

  if (loading) {
    return <h2>Loading products...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Search and Filter</h1>

      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ padding: "10px" }}
      >
        <option value="All">All Categories</option>

        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <h3>Total Products: {filteredProducts.length}</h3>

      {filteredProducts.length === 0 ? (
        <h2>No products found</h2>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "15px",
            marginTop: "20px",
          }}
        >
          {filteredProducts.map((product) => (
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
                width="100%"
                height="150"
                style={{ objectFit: "contain" }}
              />

              <h3>{product.title}</h3>
              <p>Category: {product.category}</p>
              <p>Price: ${product.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
