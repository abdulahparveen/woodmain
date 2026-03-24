import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Webside from "./Webside.jsx";

import App from "./App.jsx"; // login/register wrapper

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Webside />} />
        <Route path="/login" element={<App />} />
        <Route path="/signin" element={<App />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
