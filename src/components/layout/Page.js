// src/components/layout/Page.js
const React = window.React;

export default function Page({ children }) {
  return React.createElement(
    "div",
    { className: "min-h-screen bg-[color:var(--bg)] text-[color:var(--fg)]" },
    children
  );
}
