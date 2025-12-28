import React, { useState } from "react";

export default function ContactSection() {
  const [tab, setTab] = useState("contact");

  return (
    <section id="connect" className="contact-section">
      <h2>For Connect</h2>
      {tab === "contact" && (
        <div className="contact-box">
        <div className="info-box">
          <h3>Contact Me</h3>
          <p>Email: Mikhaa807@gmail.com</p>
          <p>Phone: 01006227755</p>
        </div>  
           <div className="formBox"> 
            <form>
                <input type="text" placeholder="Your Name" required />
                <input type="email" placeholder="Your Email" required />
                <textarea placeholder="Your Message"></textarea>
                <button type="submit">Send</button>
            </form>
           </div> 
        </div>
      )}
    </section>
  );
}