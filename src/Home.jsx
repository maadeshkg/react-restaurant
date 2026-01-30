import foodImage from "./assets/food.jpg";
import food1 from "./assets/food1.jpg";
import food2 from "./assets/food2.jpg";
import food3 from "./assets/food3.jpg";
import food4 from "./assets/food4.jpg";
import food5 from "./assets/food5.jpg";
import food6 from "./assets/food6.jpg";
import food7 from "./assets/food7.jpg";
import food8 from "./assets/food8.jpg";
import food9 from "./assets/food9.jpg";
import food10 from "./assets/food10.jpg";
import food11 from "./assets/food11.jpg";
import food12 from "./assets/food12.jpg";


import { useCart } from "./CartContext";

function Home() {
  const { addToCart } = useCart();

  const products = [
    { image: food1, price: 60, name: "Dosa" },
    { image: food2, price: 30, name: "Idly" },
    { image: food3, price: 120, name: "Meals" },
    { image: food4, price: 50, name: "Poori" },
    { image: food5, price: 70, name: "Mini Meal" },
    { image: food6, price: 15, name: "Parotta" },
    { image: food7, price: 50, name: "Lemon Rice" },
    { image: food8, price: 40, name: "Noodles" },
    { image: food9, price: 50, name: "Tomato rice" },
    { image: food10, price: 40, name: "Curd rice" },
    { image: food11, price: 60, name: "Fried rice" },
    { image: food12, price: 60, name: "Chappathi" },

  ];


  const handleBuyNow = (item) => {
    alert(`Thank you for buying ${item.name}!`);
  };
return (
  <div>
    <>
    
      <img
        src={foodImage}
        alt="food"
        style={{ width: "100%", height: "400px" }}
        id="img1"
      />

      <div className="cm1">
        {products.map((item, index) => (
          <div className="box" key={index}>
            <img src={item.image} alt={item.name} className="cls2" />
            <h3>₹{item.price}</h3>
            <h3>{item.name}</h3>
            <button
              className="add-cart-btn"
              onClick={() => addToCart(item)}
            >
              Add to Cart
            </button>
            <button
              className="buy-now-btn"
              onClick={() => handleBuyNow(item)}
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </>
  </div>
);
}
export default Home;


