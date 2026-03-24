import React, { useState } from "react";
import LoginForm from "./Login.jsx";
import SigninForm from "./Signin.jsx";

function App() {
  const [activePage, setActivePage] = useState(null); // no "home" by default

  return (
    <div className="App">
      {/* Navbar with direct buttons */}
      <div className="navbar-items">
        <button className="btn" onClick={() => setActivePage("login")}>
          Login
        </button>
        <button className="btn" onClick={() => setActivePage("signin")}>
          Signin
        </button>
      </div>

      {/* Render pages directly */}
      {activePage === "login" && <LoginForm />}
      {activePage === "signin" && <SigninForm />}
    </div>
  );
}

export default App;
