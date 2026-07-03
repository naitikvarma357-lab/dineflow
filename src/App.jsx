import "./App.css";

import pizza from "./assets/PIZZA.jpg";
import burger from "./assets/BURGER.jpg";
import pasta from "./assets/PASTA.jpg";
import salad from "./assets/TASTY SALAD.jpg";
import dessert from "./assets/DESSERT.jpg";
import coffee from "./assets/SHAKE.jpg";

const menuItems = [
  {
    image: pizza,
    name: "Margherita Pizza",
    rating: "⭐ 4.9",
    price: "₹399",
  },
  {
    image: burger,
    name: "Classic Burger",
    rating: "⭐ 4.8",
    price: "₹249",
  },
  {
    image: pasta,
    name: "Creamy Alfredo Pasta",
    rating: "⭐ 4.8",
    price: "₹329",
  },
  {
    image: salad,
    name: "Fresh Garden Salad",
    rating: "⭐ 4.7",
    price: "₹199",
  },
  {
    image: dessert,
    name: "Chocolate Lava Cake",
    rating: "⭐ 4.9",
    price: "₹179",
  },
  {
    image: coffee,
    name: "Oreo Milkshake",
    rating: "⭐ 4.8",
    price: "₹149",
  },
];

function App() {
  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        
<h2 className="logo">
  <a href="#home">🍽️ The Royal Fork</a>
</h2>
        <ul className="nav-links">
  <li><a href="#home">Home</a></li>
  <li><a href="#menu">Menu</a></li>
  <li><a href="#gallery">Gallery</a></li>
  <li><a href="#reviews">Reviews</a></li>
  <li><a href="#contact">Contact</a></li>
</ul>

        
<a href="#reservation" className="book-btn">
  Reserve Table
</a>
</nav>
      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">

          <h1>Welcome to The Royal Fork</h1>

          <p>
            Experience luxury dining with handcrafted dishes,
            elegant ambience, and easy online table reservations.
          </p>

          <div className="hero-buttons">
            <a href="#menu" className="hero-btn">
  🍽️ View Menu
</a>

            <a href="#reservation" className="hero-btn secondary-btn">
  📅 Reserve Table
</a>
          </div>

          <div className="stats">

            <div>
              <h2>⭐ 4.9</h2>
              <p>Customer Rating</p>
            </div>

            <div>
              <h2>🍽️ 5000+</h2>
              <p>Happy Customers</p>
            </div>

            <div>
              <h2>👨‍🍳 20+</h2>
              <p>Expert Chefs</p>
            </div>

          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">

        <div className="card">
          <h2>📅 Online Reservation</h2>
          <p>
            Reserve your table anytime with our fast and simple booking system.
          </p>
        </div>

        <div className="card">
          <h2>📖 QR Digital Menu</h2>
          <p>
            Scan the QR code to explore our complete food and drinks menu.
          </p>
        </div>

        <div className="card">
          <h2>⭐ Trusted by Customers</h2>
          <p>
            Read genuine customer reviews before your visit.
          </p>
        </div>

      </section>

      {/* About */}
      <section className="about">

        <div className="about-text">

          <h2>About The Royal Fork</h2>

          <p>
            At The Royal Fork, we believe every meal should be a memorable
            experience. Our chefs prepare every dish using fresh ingredients,
            authentic recipes, and premium quality standards.
          </p>

          <button className="hero-btn">
            Learn More
          </button>

        </div>

      </section>

      {/* Menu */}
      <section className="menu" id="menu">

        <h2 className="menu-title">
          Our Signature Dishes
        </h2>

        <div className="menu-grid">

          {menuItems.map((item, index) => (
            <div className="food-card" key={index}>

              <img src={item.image} alt={item.name} />

              <h3>{item.name}</h3>

              <p>{item.rating}</p>

              <h4>{item.price}</h4>

              <button className="hero-btn">
                Order Now
              </button>

            </div>
          ))}

        </div>

      </section>

      {/* Gallery */}
      <section className="gallery" id="gallery">

        <h2 className="gallery-title">
          Our Restaurant Gallery
        </h2>

        <div className="gallery-grid">

          <img src={pizza} alt="Pizza" />
          <img src={burger} alt="Burger" />
          <img src={pasta} alt="Pasta" />
          <img src={salad} alt="Salad" />
          <img src={dessert} alt="Dessert" />
          <img src={coffee} alt="Milkshake" />

        </div>

      </section>

            {/* Reviews */}
      <section className="reviews" id="reviews">
        <h2 className="reviews-title">
          What Our Customers Say
        </h2>

        <div className="reviews-grid">

          <div className="review-card">
            <h3>⭐⭐⭐⭐⭐</h3>
            <p>
              "Amazing food, beautiful ambience and excellent service.
              Highly recommended!"
            </p>
            <h4>- Rahul Sharma</h4>
          </div>

          <div className="review-card">
            <h3>⭐⭐⭐⭐⭐</h3>
            <p>
              "One of the best restaurants in the city.
              The pizza was absolutely delicious."
            </p>
            <h4>- Priya Patel</h4>
          </div>

          <div className="review-card">
            <h3>⭐⭐⭐⭐⭐</h3>
            <p>
              "Loved the desserts and the staff was very friendly.
              Will definitely visit again."
            </p>
            <h4>- Aman Verma</h4>
          </div>

        </div>

      </section>

      {/* Reservation */}
      <section className="reservation" id="reservation">

        <h2>Reserve Your Table</h2>

        <form className="reservation-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Email Address"
          />

          <input
            type="tel"
            placeholder="Phone Number"
          />

          <input
            type="date"
          />

          <input
            type="time"
          />

          <button className="hero-btn">
            Book Now
          </button>

        </form>

      </section>

      {/* Contact */}
      <section className="contact" id="contact">

        <h2>Contact Us</h2>

        <div className="contact-info">

          <p>📍 123 Food Street, Mumbai, India</p>

          <p>📞 +91 98765 43210</p>

          <p>✉️ info@theroyalfork.com</p>

          <p>🕒 Mon - Sun : 10:00 AM - 11:00 PM</p>

        </div>

      </section>
            {/* Google Map */}
      <section className="map">

        <h2>Find Us</h2>

        <div className="map-container">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps?q=Mumbai&output=embed"
            width="100%"
            height="400"
            style={{ border: 0, borderRadius: "20px" }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

      </section>

      {/* Footer */}
      <footer className="footer">

        <h2>🍽️ The Royal Fork</h2>

        <p>
          Luxury Dining • Delicious Food • Memorable Experience
        </p>

        <div className="footer-links">
          <a href="#">Home</a>
          <a href="#">Menu</a>
          <a href="#">Gallery</a>
          <a href="#">Reviews</a>
          <a href="#">Contact</a>
        </div>

        <p className="copyright">
          © 2026 The Royal Fork. All Rights Reserved.
        </p>

      </footer>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919876543210"
        className="whatsapp"
        target="_blank"
        rel="noreferrer"
      >
        💬
      </a>

    </div>
  );
}

export default App;