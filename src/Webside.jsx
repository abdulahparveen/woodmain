
import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import co1 from "./assets/co1.jpeg";
import co2 from "./assets/co2.jpeg";
import co3 from "./assets/co3.jpeg";
import co4 from "./assets/co4.jpeg";
import co5 from "./assets/co5.jpeg";
import coll from "./assets/coll.png";
import fasion from "./assets/fasion.png";


const products = [ 
  {
    id: 1,
    name: "Crosby Backpack 36",
    price: "$180.00",
    oldPrice: "$220.00",
    img: co1, // ✅ use variable
  },
  {
    id: 2,
    name: "Hooded Technical Jacket",
    price: "$150.00",
    img: co2, // ✅ use variable
  },
  {
    id: 3,
    name: "Knitted Top",
    price: "$120.00",
    img: co3, // ✅ use variable
  },
  {
    id: 4,
    name: "Ladies' Jeans",
    price: "$38.00",
    img: co4, // ✅ use variable
    discount: "-18%",
  },
  {
    id: 5,
    name: "Thick Sole Sneakers",
    price: "$45.00",
    oldPrice: "$55.00",
    img: co5, // ✅ use variable
  },
];

function ProductCard({ product }) {
  return (
    <div
   style={{
  background: "#fff",
  border: "1px solid #eee",
  borderRadius: "8px",
  padding: "15px",
  textAlign: "center",
  position: "relative",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
}}

    >
      <img
        src={product.img}
        alt={product.name}
        style={{ width: "100%", height: "auto" }}
      />
      <div style={{ fontWeight: "bold", margin: "10px 0" }}>{product.name}</div>
      <div style={{ color: "#333" }}>
        {product.price}
        {product.oldPrice && (
          <span
            style={{
              textDecoration: "line-through",
              color: "#999",
              marginLeft: "5px",
            }}
          >
            {product.oldPrice}
          </span>
        )}
      </div>
      {product.discount && (
        <div
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            background: "green",
            color: "white",
            padding: "4px 8px",
            fontSize: "0.8rem",
            borderRadius: "4px",
          }}
        >
          {product.discount}
        </div>
      )}
    </div>
  );
}

function Webside() {
  return (
    <>
      {/* Top banner with arrows */}
      <div
  className="container text-center my-3 d-flex justify-content-center align-items-center"
  style={{ backgroundColor: "lightgray" }}
>
  <button className="btn btn-link text-dark me-2" style={{ backgroundColor: "lightgray" }}>
    <i className="bi bi-arrow-left"></i>
  </button>

  <h3 style={{ margin: 0, letterSpacing: "2px", whiteSpace: "nowrap" }}>
    Free shopping details
  </h3>

  <button className="btn btn-link text-dark ms-2" style={{ backgroundColor: "lightgray" }}>
    <i className="bi bi-arrow-right"></i>
  </button>
</div>
<nav className="navbar navbar-expand-lg bg-white text-dark">
  <div className="container-fluid mx-3 my-3 p-3">
    <a className="navbar-brand fw-bold text-dark" href="#">
      WOODMART
    </a>

    {/* Toggler for mobile */}
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNavDropdown"
      aria-controls="navbarNavDropdown"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Collapsible content */}
    <div className="collapse navbar-collapse" id="navbarNavDropdown">
      {/* Nav links */}
      <ul className="navbar-nav mx-auto gap-3">
        <li className="nav-item dropdown">
          <a
            className="nav-link dropdown-toggle"
            href="#"
            id="womenDropdown"
            role="button"
            data-bs-toggle="dropdown"
          >
            WOMEN
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">Home 1</a></li>
            <li><a className="dropdown-item" href="#">Home 2</a></li>
            <li><a className="dropdown-item" href="#">Home 3</a></li>
          </ul>
        </li>
        <li className="nav-item"><a className="nav-link" href="#">MEN</a></li>

        {/* Kids dropdown */}
        <li className="nav-item dropdown">
          <a
            className="nav-link dropdown-toggle"
            href="#"
            id="kidsDropdown"
            role="button"
            data-bs-toggle="dropdown"
          >
            KIDS
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">Home 1</a></li>
            <li><a className="dropdown-item" href="#">Home 2</a></li>
          </ul>
        </li>
      </ul>

      {/* Search bar (desktop only) */}
      <form className="d-none d-lg-flex mx-auto gap-2" style={{ maxWidth: "250px" }}>
        <input
          type="text"
          className="form-control rounded-0"
          placeholder="Search..."
        />
        <button type="submit" className="btn btn-dark rounded-0">
          <i className="bi bi-search"></i>
        </button>
      </form>

      {/* Signin/Login buttons - desktop (always visible) */}
      <div className="d-none d-lg-flex gap-2">
        <Link to="/signin" className="btn btn-outline-dark rounded-0">Signin</Link>
        <Link to="/login" className="btn btn-dark rounded-0">Login</Link>
      </div>

      {/* Signin/Login buttons - mobile (inside collapse, below Kids) */}
      <div className="d-lg-none mt-3 d-flex flex-column gap-2">
        <Link to="/signin" className="btn btn-outline-dark rounded-0">Signin</Link>
        <Link to="/login" className="btn btn-dark rounded-0">Login</Link>
      </div>
    </div>
  </div>
</nav>

     
      {/* Banner image */}
      <div
        style={{
          width: "100%",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#f0f0f0",
        }}
      >
       <img
  src={fasion}
  alt="Fashion Banner"
  style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
/>

      </div>

      {/* Recently Viewed Section */}
      <div style={{ maxWidth: "1200px", margin: "40px auto", padding: "0 20px" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "20px" }}>Recently Viewed</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
          }}
        >
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <a
          href="#"
          style={{
            marginTop: "30px",
            display: "inline-block",
            background: "green",
            color: "white",
            padding: "10px 20px",
            textDecoration: "none",
            fontWeight: "bold",
            borderRadius: "5px",
          }}
        >
          Buy WoodMart
        </a>
      </div>
      
{/* Full-Width Collections Banner */}
<div className="container my-5 mt-6 mb-6">
  <h2 className="mb-4 text-center fw-bold">New Collections</h2>

  <div className="position-relative">
    <img
  src={coll}
  alt="New Collections"
  className="img-fluid rounded shadow"
  style={{ objectFit: "cover", width: "100%", maxHeight: "600px" }}
/>


    {/* Overlay Content */}
    <div
      className="position-absolute top-50 start-50 translate-middle w-100 "
      style={{ backgroundColor: "rgba(255,255,255,0.85)" }}
    >
      <div className="row align-items-center text-center text-md-center">
        
        {/* Text Column */}
        <div className="col-12 col-md-8 text-dark">
          <h3 className="fw-bold mb-2">Joyful Collection</h3>
          <p className="mb-0">
            The New Joyful Collection is available now at woodmart.com
          </p>
        </div>

        {/* Button Column */}
        <div className="col-12 col-md-2 text-md-center text-center aign-item-center ">
          <a href="#" className="btn btn-dark">View Feature</a>
        </div>

      </div>
    </div>
  </div>
</div>


<footer className="bg-dark text-light pt-5 pb-4 mb-6 mt-6">
  <div className="container">
    <div className="row text-center text-md-start">
      
      {/* Company Info */}
      <div className="col-12 col-md-3 mb-4">
        <h5>WOODMART</h5>
        <p>
          WOODMART is a leading fashion brand offering stylish and affordable products.
        </p>
        <p>&copy; {new Date().getFullYear()} WOODMART. All rights reserved.</p>
      </div>

      {/* Quick Links */}
      <div className="col-6 col-md-3 mb-4">
        <h5>Quick Links</h5>
        <ul className="list-unstyled">
          <li><a href="/about" className="text-light">About Us</a></li>
          <li><a href="/services" className="text-light">Services</a></li>
          <li><a href="/blog" className="text-light">Blog</a></li>
          <li><a href="/contact" className="text-light">Contact</a></li>
        </ul>
      </div>

      {/* Resources */}
      <div className="col-6 col-md-3 mb-4">
        <h5>Resources</h5>
        <ul className="list-unstyled">
          <li><a href="/faq" className="text-light">FAQ</a></li>
          <li><a href="/support" className="text-light">Support</a></li>
          <li><a href="/privacy" className="text-light">Privacy Policy</a></li>
          <li><a href="/terms" className="text-light">Terms & Conditions</a></li>
        </ul>
      </div>

      {/* Newsletter Signup */}
      <div className="col-12 col-md-3 mb-4">
        <h5>Newsletter</h5>
        <p>Subscribe to get the latest updates and offers.</p>
        <form className="d-flex flex-column flex-sm-row">
          <input 
            type="email" 
            className="form-control mb-2 mb-sm-0 me-sm-2" 
            placeholder="Enter your email" 
          />
          <button className="btn btn-primary">Subscribe</button>
        </form>
      </div>
    </div>
{/* Social Icons */}
<div className="mt-4">
  <div className="d-flex flex-column flex-sm-row justify-content-center align-items-center">
    <a href="https://facebook.com" className="text-light mb-2 mb-sm-0 mx-sm-2">
      <i className="bi bi-facebook me-1"></i> Facebook
    </a>
    <a href="https://twitter.com" className="text-light mb-2 mb-sm-0 mx-sm-2">
      <i className="bi bi-twitter me-1"></i> Twitter
    </a>
    <a href="https://instagram.com" className="text-light mb-2 mb-sm-0 mx-sm-2">
      <i className="bi bi-instagram me-1"></i> Instagram
    </a>
    <a href="https://linkedin.com" className="text-light mb-2 mb-sm-0 mx-sm-2">
      <i className="bi bi-linkedin me-1"></i> LinkedIn
    </a>
  </div>
</div>
</div>
</footer>


    </>
  );
}

export default Webside;


