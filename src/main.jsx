import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Prevent FOUC by adding loaded class when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loaded");
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
