// src/main.js
import App from "./app/App.js";

const React = window.React;
const ReactDOM = window.ReactDOM;

ReactDOM.createRoot(document.getElementById("root")).render(
  React.createElement(React.StrictMode, null, React.createElement(App))
);
