import React, { useState, useEffect } from "react";
import "./ProductCard.css";

function ProductCard({ image, name, price }) {
  const [quantity, setQuantity] = useState(1);
  const [total, setTotal] = useState(price);

  // Update total price whenever quantity changes
  useEffect(() => {
    setTotal(price * quantity);

    if (quantity < 1) {
      alert("Quantity cannot be less than 1!");
    }

    if (quantity > 9) {
      alert("Quantity cannot be greater than 9!");
    }
  }, [quantity, price]);

  const increaseQuantity = () => {
    if (quantity < 9) {
      setQuantity(quantity + 1);
    } else {
      alert("Maximum quantity is 9!");
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    } else {
      alert("Minimum quantity is 1!");
    }
  };

  return (
    <div className="product-card">
      <img src={image} alt={name} />

      <h2>{name}</h2>

      <p>Price: ₹{price}</p>

      <div className="quantity">
        <button onClick={decreaseQuantity}>−</button>

        <span>{quantity}</span>

        <button onClick={increaseQuantity}>+</button>
      </div>

      <h3>Total Price: ₹{total}</h3>
    </div>
  );
}

export default ProductCard;