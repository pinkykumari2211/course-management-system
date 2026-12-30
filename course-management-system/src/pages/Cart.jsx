import { useState } from "react";

const Cart = () => {
  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem("cart") || "[]"),
  );

  const removeItem = (indexToRemove) => {
    const updated = cart.filter((_, i) => i !== indexToRemove);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const total = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);

  return (
    <div>
      <h2>My Cart ({cart.length})</h2>
      {cart.length === 0 ? (
        <p>Cart empty hai</p>
      ) : (
        cart.map((item, index) => (
          <div
            key={index}
            style={{
              background: "#fff",
              padding: "12px",
              marginBottom: "10px",
            }}
          >
            <strong>{item.title}</strong> — ₹{item.price}
            <button
              onClick={() => removeItem(index)}
              style={{ marginLeft: "12px" }}
            >
              Remove
            </button>
          </div>
        ))
      )}
      <h3>Total: ₹{total}</h3>
    </div>
  );
};

export default Cart;
