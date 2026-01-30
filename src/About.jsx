import React from "react";
import Restaurants from "./assets/Restaurants.jpg";

function About() {
  return(
    <>
  <h1 style={{textAlign:"center"}}> About us</h1>
  <p className="p1">Welcome to Royal Foods, your one-stop destination for authentic South Indian flavors.
     We serve fresh, traditional dishes made with love and quality ingredients, bringing the taste of home right to your plate.</p>
 
  <div>
  <img src={Restaurants} alt="food" style={{ width: "1250px", height: "400px", position: "relative",left: "43px"}} />
</div>
<p className="p1">At Royal Foods, we believe that food is more than just a meal — its an experience. Our mission is to bring the rich and diverse flavors of South Indian cuisine to your table, whether you’re craving crispy dosas, fluffy idlis, spicy vadas, or aromatic curries.

We take pride in using fresh ingredients, authentic recipes, and traditional cooking methods to ensure every dish is made with care and love. Whether you’re dining with family, hosting friends, or enjoying a quiet meal, we promise a delightful culinary journey with every order.

Thank you for choosing Royal Foods. Sit back, relax, and let us serve you the taste of South India — fresh, fast, and flavorful!</p>
</>
)}

export default About;
