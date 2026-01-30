import React, { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); 
    alert("Message sent successfully!");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    
    <div style={{padding:"50px", fontFamily: "Arial",}}>
      <h1 style={{ textAlign: "center", color: "#333",fontSize:"40px",bottom:"35px",position:"relative"}}>Contact Us</h1>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px",maxWidth:"1200px" }}>
        <div style={{ width: "40%",position:"relative",bottom:"40px" }}>
          <h2>Our Restaurant</h2>
          <p>📍 123 royal food Street, Chennai, Tamil Nadu</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ support@royalfoods.com</p>
        </div>
        <div style={{ width: "50%",position:"relative",bottom:"50px" }}>
          <h2>Send Us a Message</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{ width: "100%", margin: "5px 0", padding: "10px" }}
            />
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ width: "100%", margin: "5px 0", padding: "10px" }}
            />
            <textarea
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              style={{ width: "100%", margin: "5px 0", padding: "10px", height: "100px" }}
            ></textarea>
            <button
              type="submit"
              style={{ background: "green", color: "#fff", padding: "10px 20px", border: "none" }}
            >
              Send
            </button>
          </form> 
        </div>
      </div>
    </div>

  );
}
