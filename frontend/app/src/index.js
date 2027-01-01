import React from "react";
import ReactDOM from "react-dom/client";
import axios from "axios";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import "./bootstrap.min.css";
import store from "./store";
import { Provider } from "react-redux";

// In production on Render, point Axios directly at the backend service URL.
// Locally, leave REACT_APP_API_URL unset so CRA's proxy handles /api/* requests.
if (process.env.REACT_APP_API_URL) {
  axios.defaults.baseURL = process.env.REACT_APP_API_URL.replace(/\/+$/, "");
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <Provider store={store}>
    <App />
  </Provider>
);

reportWebVitals();
