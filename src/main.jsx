import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { inject } from "@vercel/analytics";
import "./index.css";
import ShawnPortfolioHomepage from "./App.jsx";

inject();

const root = document.getElementById("root");
const portfolio = (
  <React.StrictMode>
    <ShawnPortfolioHomepage />
  </React.StrictMode>
);

if (root.hasChildNodes()) hydrateRoot(root, portfolio);
else createRoot(root).render(portfolio);
