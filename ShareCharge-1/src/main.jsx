import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { WalletProvider } from "./context/WalletContext";
import "./index.css"; // Ensure you have this file for Tailwind styles
import './assets/styles/globals.css';
import { AuthProvider } from "./context/AuthContext";
// main.jsx or App.jsx


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <WalletProvider>
      <AuthProvider>
      <App />
      </AuthProvider>
    </WalletProvider>
  </React.StrictMode>
);
