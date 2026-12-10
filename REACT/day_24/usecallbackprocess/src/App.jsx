
import React, { useState, useMemo } from "react";

function App() {
  const products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 50000 },
    { id: 2, name: "Mobile", category: "Electronics", price: 20000 },
    { id: 3, name: "Headphones", category: "Electronics", price: 2000 },
    { id: 4, name: "Keyboard", category: "Electronics", price: 1500 },
    { id: 5, name: "Mouse", category: "Electronics", price: 800 },
    { id: 6, name: "T-Shirt", category: "Clothing", price: 500 },
    { id: 7, name: "Jeans", category: "Clothing", price: 1200 },
    { id: 8, name: "Shoes", category: "Clothing", price: 2500 },
    { id: 9, name: "Watch", category: "Accessories", price: 3000 },
    { id: 10, name: "Bag", category: "Accessories", price: 1000 },
  ];

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [dark, setDark] = useState(false);

  // Search and filter products
  const filteredProducts = useMemo(() => {
    console.log("Filtering products");

    return products.filter((product) => {
      const matchName = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchCategory =
        category === "All" || product.category === category;

      return matchName && matchCategory;
    });
  }, [search, category]);

  // Sort products by price
  const sortedProducts = useMemo(() => {
    console.log("Sorting products");

    const result = [...filteredProducts];

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [filteredProducts, sort]);

  // Calculate total price
  const totalPrice = useMemo(() => {
    console.log("Calculating total price");

    return sortedProducts.reduce(
      (total, product) => total + product.price,
      0
    );
  }, [sortedProducts]);

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "20px",
        backgroundColor: dark ? "#222" : "#f5f5f5",
        color: dark ? "white" : "black",
      }}
    >
      <h1>Product Management</h1>

      <button onClick={() => setDark(!dark)}>
        {dark ? "Light Theme" : "Dark Theme"}
      </button>

      <br />
      <br />

      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Accessories">Accessories</option>
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="default">Default Price</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>

      <h3>Total Products: {sortedProducts.length}</h3>

      <h3>
        Total Price: ₹{totalPrice.toLocaleString("en-IN")}
      </h3>

      {sortedProducts.length === 0 ? (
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
          {sortedProducts.map((product) => (
            <div
              key={product.id}
              style={{
                border: "1px solid gray",
                borderRadius: "10px",
                padding: "15px",
              }}
            >
              <h3>{product.name}</h3>
              <p>Category: {product.category}</p>
              <p>Price: ₹{product.price.toLocaleString("en-IN")}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
