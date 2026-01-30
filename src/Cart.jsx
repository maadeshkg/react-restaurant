import React from "react";
import { useCart } from "./CartContext";
function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const handleBuyNow = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    alert("Successfully purchased! Thank you");
    clearCart();
  };
  return (
    <div style={{ position:"relative",bottom:"250px",padding:"250px",right:"240px"}}>
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <ol style={{position:"relative",left:"350px"}}>
            {cart.map((item, index) => (
              <li key={index}>
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: "100px", marginRight: "10px" }}
                />
                {item.name} - ₹{item.price}
                <button
                  onClick={() => removeFromCart(index)}
                  style={{
                    marginLeft: "10px",
                    background: "red",
                    color: "white",
                    border: "none",
                    padding: "5px 10px",
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
              </li>
            ))}
          </ol>
          <h3>Total: ₹{total}</h3>
          <button
            onClick={handleBuyNow}
            style={{
              padding: "10px 20px",
              background: "green",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              marginTop: "10px",
            }}
          >
            Buy Now
          </button>
          
          
          
        </>
      )}
    </div>
  );
}
export default Cart;


