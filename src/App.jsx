import React from "react";
import ProductCard from "./components/ProductCard";
import "./App.css";

function App() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    },
    {
      id: 2,
      name: "Headphones",
      price: 2000,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
    },
    {
  id: 3,
  name: "Smart Watch",
  price: 3000,
  image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
}
  ];

  return (
    <div>
      <h1>Product Store</h1>

      <div className="products">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
